import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Home, Flag, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* Large 404 */}
            <div className="relative mb-8">
              <span className="font-racing text-[150px] sm:text-[200px] md:text-[280px] font-black text-primary/10 leading-none select-none">
                404
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <Flag className="w-16 h-16 md:w-20 md:h-20 text-primary animate-pulse" />
              </div>
            </div>

            {/* Message */}
            <h1 className="font-racing text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4">
              Off Track
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Looks like you've taken a wrong turn. This page doesn't exist on our circuit.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/"
                className="btn-racing inline-flex items-center gap-2 px-6 py-3 rounded-sm font-racing"
              >
                <Home className="w-5 h-5" />
                Back to Home
              </Link>
              <button
                onClick={() => window.history.back()}
                className="btn-ghost-racing inline-flex items-center gap-2 px-6 py-3 rounded-sm font-racing"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
