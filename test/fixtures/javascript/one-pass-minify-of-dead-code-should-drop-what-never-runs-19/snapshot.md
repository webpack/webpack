## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] return[22,28] name[29,30] ;[30,31] if[32,34] ([35,36] name[36,37] ([37,38] )[38,39] )[39,40] return[41,47] name[48,49] ;[49,50] return[51,57] name[58,59] ;[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,62]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,62]
      body[0]: IfStatement[15,31]
        test: Identifier[19,20] name="p"
        consequent: ReturnStatement[22,31]
          argument: Identifier[29,30] name="q"
      body[1]: IfStatement[32,50]
        test: CallExpression[36,39]
          callee: Identifier[36,37] name="x"
        consequent: ReturnStatement[41,50]
          argument: Identifier[48,49] name="a"
      body[2]: ReturnStatement[51,60]
        argument: Identifier[58,59] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (p) return q;
  if (x()) return a;
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(p)return q;if(x())return a;return a}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return p?q:x()?a:a}
```

## prints {"mode":"copy"}: code

```
function f() { if (p) return q; if (x()) return a; return a; }

```
