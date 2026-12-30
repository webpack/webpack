// Each name would start a declaration without its parentheses.
const accessor = 1, declare = 1, module = 1, namespace = 1, type = 1, using = 1;
(accessor as any);
(declare as any);
(module as any);
(namespace as any);
(namespace as any), run();
(type as any);
(type as any) as T;
(type as any).x;
(type satisfies T);
(using as any);
for ((using as any); ; ) break;
for ((using as any), run(); ; ) break;
run(), (type as any);
let a = (type as any);
run(type as any);
other as any;
// `1e999` prints as a division.
1e999!.missing;
2 / (<any>1e999);
2 / (<any>-1e999);
2 / (1e999 as any);
run(1e999!);
