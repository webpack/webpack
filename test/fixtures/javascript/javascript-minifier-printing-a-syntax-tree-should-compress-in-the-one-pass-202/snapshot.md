## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] if[18,20] ([20,21] name[21,22] )[22,23] {[23,24] ;[24,25] if[25,27] ([27,28] name[28,29] )[29,30] return[30,36] num[37,38] ;[38,39] if[39,41] ([41,42] name[42,43] )[43,44] return[44,50] num[51,52] ;[52,53] return[53,59] num[60,61] }[61,62] return[62,68] num[69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    params[2]: Identifier[15,16] name="c"
    body: BlockStatement[17,71]
      body[0]: IfStatement[18,62]
        test: Identifier[21,22] name="a"
        consequent: BlockStatement[23,62]
          body[0]: EmptyStatement[24,25]
          body[1]: IfStatement[25,39]
            test: Identifier[28,29] name="b"
            consequent: ReturnStatement[30,39]
              argument: Literal[37,38] value=1 raw="1"
          body[2]: IfStatement[39,53]
            test: Identifier[42,43] name="c"
            consequent: ReturnStatement[44,53]
              argument: Literal[51,52] value=4 raw="4"
          body[3]: ReturnStatement[53,61]
            argument: Literal[60,61] value=2 raw="2"
      body[1]: ReturnStatement[62,70]
        argument: Literal[69,70] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, c) {
  if (a) {
    if (b) return 1;
    if (c) return 4;
    return 2;
  }
  return 3;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b,c){if(a){if(b)return 1;if(c)return 4;return 2}return 3}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r,n,f){return r?n?1:f?4:2:3}
```

## prints {"mode":"copy"}: code

```
function f(a,b,c){if(a){;if(b)return 1;if(c)return 4;return 2}return 3}
```
