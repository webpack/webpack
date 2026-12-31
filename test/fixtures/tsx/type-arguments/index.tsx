const closed = <A<B> />;
const open = <A<B<C>>>it's</A>;
const several = <A.B<C, "d", { e: F }> g="h" {...i}>j</A.B>;
const functions = <A<(b: C) => D> />;
const commented = <A<B /* one */> // two
	c />;
const tight = <A<B>/>;
const attribute = <a b=<C<D>/>/>;
