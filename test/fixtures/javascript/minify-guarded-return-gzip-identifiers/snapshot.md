## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] return[22,28] name[29,30] ;[30,31] if[32,34] ([35,36] name[36,37] )[37,38] return[39,45] name[46,47] ;[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="_"
    body: BlockStatement[13,50]
      body[0]: IfStatement[15,31]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[22,31]
          argument: Identifier[29,30] name="c"
      body[1]: IfStatement[32,48]
        test: Identifier[36,37] name="b"
        consequent: ReturnStatement[39,48]
          argument: Identifier[46,47] name="d"
```

## prints {"mode":"beautify"}: code

```
function _() {
  if (a) return c;
  if (b) return d;
}
```

## prints {"mode":"minify"}: code

```
function _(){if(a)return c;if(b)return d}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function _(){if(a)return c;if(b)return d}
```

## prints {"mode":"copy"}: code

```
function _() { if (a) return c; if (b) return d; }

```
