import { useState, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Camera, Upload, MapPin, CheckCircle } from 'phosphor-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { gsap } from 'gsap';

const formSchema = z.object({
  binLocation: z.string().min(1, 'Bin location is required'),
  address: z.string().min(10, 'Please provide detailed address'),
  description: z.string().optional(),
  image: z.instanceof(FileList).optional(),
});

type FormData = z.infer<typeof formSchema>;

const Scan = () => {
  const [scannedCode, setScannedCode] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      binLocation: '',
      address: '',
      description: '',
    },
  });

  useEffect(() => {
    // GSAP entrance animations
    gsap.fromTo('.scan-container', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
    );
  }, []);

  const startScanning = () => {
    setIsScanning(true);
    
    scannerRef.current = new Html5QrcodeScanner(
      'qr-reader',
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
      },
      false
    );

    scannerRef.current.render(
      (decodedText) => {
        setScannedCode(decodedText);
        setIsScanning(false);
        scannerRef.current?.clear();
        
        // Animate success
        gsap.fromTo('.scan-success',
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }
        );

        toast({
          title: "QR Code Scanned Successfully!",
          description: "Please fill the form below to report the bin status.",
        });
      },
      (error) => {
        console.log('QR scan error:', error);
      }
    );
  };

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.clear();
      setIsScanning(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    try {
      // Simulate form submission
      console.log('Form Data:', {
        ...data,
        scannedCode,
        image: data.image?.[0],
      });

      // Animate form submission
      gsap.to('.form-container', {
        opacity: 0,
        y: -20,
        duration: 0.5,
        onComplete: () => {
          setIsSubmitted(true);
          gsap.fromTo('.success-container',
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
          );
        }
      });

      toast({
        title: "Report Submitted Successfully!",
        description: "Thank you for helping keep our environment clean.",
      });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-background via-background/95 to-accent/20">
        <div className="success-container text-center space-y-6 max-w-md">
          <div className="w-24 h-24 mx-auto rounded-full glass-card flex items-center justify-center">
            <CheckCircle size={48} className="text-green-400" />
          </div>
          <h1 className="text-3xl font-poppins font-bold glow-text">
            Report Submitted!
          </h1>
          <p className="text-foreground-muted">
            Thank you for contributing to a cleaner environment. Your report has been received and will be processed soon.
          </p>
          <Button 
            onClick={() => window.location.href = '/'}
            className="btn-neon"
          >
            Return Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-background/95 to-accent/20">
      <div className="container mx-auto max-w-2xl pt-24">
        <div className="scan-container space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-poppins font-bold glow-text">
              Scan QR Code
            </h1>
            <p className="text-foreground-muted">
              Scan the QR code on the bin and report if it's full
            </p>
          </div>

          {/* QR Scanner Section */}
          {!scannedCode && (
            <div className="glass-card p-6 space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-4">Step 1: Scan QR Code</h2>
                {!isScanning ? (
                  <div className="space-y-4">
                    <div className="w-32 h-32 mx-auto rounded-lg glass-card flex items-center justify-center">
                      <Camera size={48} className="text-foreground-muted" />
                    </div>
                    <Button onClick={startScanning} className="btn-neon">
                      <Camera className="mr-2" size={20} />
                      Start Scanning
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div id="qr-reader" className="mx-auto"></div>
                    <Button onClick={stopScanning} variant="outline">
                      Stop Scanning
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Scanned Code Success */}
          {scannedCode && (
            <div className="scan-success glass-card p-6 text-center space-y-4">
              <CheckCircle size={48} className="mx-auto text-green-400" />
              <h3 className="text-xl font-semibold">QR Code Scanned Successfully!</h3>
              <p className="text-sm text-foreground-muted break-all">
                Code: {scannedCode}
              </p>
            </div>
          )}

          {/* Report Form */}
          {scannedCode && (
            <div className="form-container glass-card p-6 space-y-6">
              <h2 className="text-xl font-semibold text-center">Step 2: Report Bin Status</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="binLocation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <MapPin size={16} />
                          Bin Location/ID
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter bin location or ID"
                            className="glass-input"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Temple/Building Address</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Provide detailed address of the temple or building..."
                            className="glass-input min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any additional information about the bin condition..."
                            className="glass-input"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="image"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Upload size={16} />
                          Upload Image of Bin
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="file"
                            accept="image/*"
                            className="glass-input file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                            onChange={(e) => field.onChange(e.target.files)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="btn-neon w-full">
                    Submit Report
                  </Button>
                </form>
              </Form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Scan;
