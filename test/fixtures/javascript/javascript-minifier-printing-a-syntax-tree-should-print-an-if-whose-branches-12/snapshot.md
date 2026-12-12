## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] num[28,29] ;[29,30] else[30,34] if[35,37] ([37,38] name[38,39] ([39,40] name[40,41] )[41,42] )[42,43] return[43,49] num[50,51] ;[51,52] else[52,56] return[57,63] num[64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,66]
      body: IfStatement[16,65]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,30]
          argument: Literal[28,29] value=1 raw="1"
        alternate: IfStatement[35,65]
          test: CallExpression[38,42]
            callee: Identifier[38,39] name="g"
            arguments: Identifier[40,41] name="b"
          consequent: ReturnStatement[43,52]
            argument: Literal[50,51] value=2 raw="2"
          alternate: ReturnStatement[57,65]
            argument: Literal[64,65] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return 1; else if (g(b)) return 2; else return 2;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return 1;else if(g(b))return 2;else return 2}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(a,b){return a?1:g(b)?2:2}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return 1;else if(g(b))return 2;else return 2}
```
