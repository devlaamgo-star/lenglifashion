import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SizeGuide = () => {
  const tops = [
    { size: "XS", bust: "30-32", waist: "24-26", hip: "34-36", length: "24" },
    { size: "S", bust: "32-34", waist: "26-28", hip: "36-38", length: "24.5" },
    { size: "M", bust: "34-36", waist: "28-30", hip: "38-40", length: "25" },
    { size: "L", bust: "36-38", waist: "30-32", hip: "40-42", length: "25.5" },
    { size: "XL", bust: "38-40", waist: "32-34", hip: "42-44", length: "26" },
    { size: "XXL", bust: "40-42", waist: "34-36", hip: "44-46", length: "26.5" }
  ];

  const bottoms = [
    { size: "XS", waist: "24-26", hip: "34-36", inseam: "29", rise: "8" },
    { size: "S", waist: "26-28", hip: "36-38", inseam: "29.5", rise: "8.5" },
    { size: "M", waist: "28-30", hip: "38-40", inseam: "30", rise: "9" },
    { size: "L", waist: "30-32", hip: "40-42", inseam: "30.5", rise: "9.5" },
    { size: "XL", waist: "32-34", hip: "42-44", inseam: "31", rise: "10" },
    { size: "XXL", waist: "34-36", hip: "44-46", inseam: "31.5", rise: "10.5" }
  ];

  const dresses = [
    { size: "XS", bust: "30-32", waist: "24-26", hip: "34-36", length: "36" },
    { size: "S", bust: "32-34", waist: "26-28", hip: "36-38", length: "36.5" },
    { size: "M", bust: "34-36", waist: "28-30", hip: "38-40", length: "37" },
    { size: "L", bust: "36-38", waist: "30-32", hip: "40-42", length: "37.5" },
    { size: "XL", bust: "38-40", waist: "32-34", hip: "42-44", length: "38" },
    { size: "XXL", bust: "40-42", waist: "34-36", hip: "44-46", length: "38.5" }
  ];

  const outerwear = [
    { size: "XS", chest: "32-34", length: "24", sleeve: "23" },
    { size: "S", chest: "34-36", length: "24.5", sleeve: "23.5" },
    { size: "M", chest: "36-38", length: "25", sleeve: "24" },
    { size: "L", chest: "38-40", length: "25.5", sleeve: "24.5" },
    { size: "XL", chest: "40-42", length: "26", sleeve: "25" },
    { size: "XXL", chest: "42-44", length: "26.5", sleeve: "25.5" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-custom py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
            Size Guide
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Find your perfect fit with our comprehensive size guide. 
            All measurements are in inches and based on body measurements, not garment measurements.
          </p>
        </section>

        {/* How to Measure */}
        <section className="mb-16">
          <Card className="p-8">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-heading text-foreground">
                How to Measure Yourself
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">1</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">Bust/Chest</h3>
                  <p className="text-muted-foreground text-sm">
                    Measure around the fullest part of your bust/chest, keeping the tape level.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">2</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">Waist</h3>
                  <p className="text-muted-foreground text-sm">
                    Measure around your natural waistline, which is the narrowest part of your torso.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">3</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">Hip</h3>
                  <p className="text-muted-foreground text-sm">
                    Measure around the fullest part of your hips, about 7-9 inches below your waist.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">4</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">Inseam</h3>
                  <p className="text-muted-foreground text-sm">
                    Measure from your crotch to the bottom of your ankle along the inside of your leg.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Size Charts */}
        <section className="mb-16">
          <Tabs defaultValue="tops" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="tops">Tops & Sweaters</TabsTrigger>
              <TabsTrigger value="bottoms">Bottoms</TabsTrigger>
              <TabsTrigger value="dresses">Dresses</TabsTrigger>
              <TabsTrigger value="outerwear">Outerwear</TabsTrigger>
            </TabsList>
            
            <TabsContent value="tops" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Tops & Sweaters Size Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 font-heading">Size</th>
                          <th className="text-center py-3 font-heading">Bust (in)</th>
                          <th className="text-center py-3 font-heading">Waist (in)</th>
                          <th className="text-center py-3 font-heading">Hip (in)</th>
                          <th className="text-center py-3 font-heading">Length (in)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tops.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-secondary/50">
                            <td className="py-3">
                              <Badge variant="outline">{item.size}</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">{item.bust}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.waist}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.hip}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="bottoms" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Bottoms Size Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 font-heading">Size</th>
                          <th className="text-center py-3 font-heading">Waist (in)</th>
                          <th className="text-center py-3 font-heading">Hip (in)</th>
                          <th className="text-center py-3 font-heading">Inseam (in)</th>
                          <th className="text-center py-3 font-heading">Rise (in)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bottoms.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-secondary/50">
                            <td className="py-3">
                              <Badge variant="outline">{item.size}</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">{item.waist}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.hip}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.inseam}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.rise}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="dresses" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Dresses Size Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 font-heading">Size</th>
                          <th className="text-center py-3 font-heading">Bust (in)</th>
                          <th className="text-center py-3 font-heading">Waist (in)</th>
                          <th className="text-center py-3 font-heading">Hip (in)</th>
                          <th className="text-center py-3 font-heading">Length (in)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dresses.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-secondary/50">
                            <td className="py-3">
                              <Badge variant="outline">{item.size}</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">{item.bust}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.waist}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.hip}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="outerwear" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Outerwear Size Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 font-heading">Size</th>
                          <th className="text-center py-3 font-heading">Chest (in)</th>
                          <th className="text-center py-3 font-heading">Length (in)</th>
                          <th className="text-center py-3 font-heading">Sleeve (in)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {outerwear.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-secondary/50">
                            <td className="py-3">
                              <Badge variant="outline">{item.size}</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">{item.chest}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.length}</td>
                            <td className="text-center py-3 text-muted-foreground">{item.sleeve}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="my-16" />

        {/* Fit Tips */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Fit Tips & Notes
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-heading font-bold text-foreground mb-4 flex items-center">
                  <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-sm">💡</span>
                  </span>
                  Between Sizes?
                </h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• For fitted styles, we recommend sizing down</li>
                  <li>• For relaxed fits and layering pieces, size up</li>
                  <li>• Consider the fabric composition - knits have more stretch</li>
                  <li>• Check individual product descriptions for specific fit notes</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-heading font-bold text-foreground mb-4 flex items-center">
                  <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-sm">📏</span>
                  </span>
                  Measuring Tips
                </h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Use a soft measuring tape</li>
                  <li>• Measure over undergarments or fitted clothing</li>
                  <li>• Keep the tape snug but not tight</li>
                  <li>• Have someone help you for the most accurate measurements</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-heading font-bold text-foreground mb-4 flex items-center">
                  <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-sm">👗</span>
                  </span>
                  Fabric Considerations
                </h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Cotton and linen may shrink slightly after washing</li>
                  <li>• Knit fabrics offer more flexibility and forgiveness</li>
                  <li>• Structured pieces like blazers should fit more precisely</li>
                  <li>• Consider the season - looser fits for layering</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-heading font-bold text-foreground mb-4 flex items-center">
                  <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-sm">🔄</span>
                  </span>
                  Easy Returns
                </h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Free returns within 30 days</li>
                  <li>• Items must be unworn with tags attached</li>
                  <li>• We offer exchanges for different sizes</li>
                  <li>• Contact our team for personalized fit advice</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact for Help */}
        <section className="bg-secondary rounded-lg p-12 text-center">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
            Still Need Help?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our styling team is here to help you find the perfect fit. 
            Contact us for personalized size recommendations based on your measurements and preferred fit.
          </p>
          <div className="flex justify-center">
            <Link to="/stylist-services">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
                Contact Our Stylists
              </button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SizeGuide;