## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] if[31,33] ([34,35] name[35,36] )[36,37] return[54,60] num[61,62] ;[62,63] if[76,78] ([79,80] name[80,81] )[81,82] return[99,105] name[106,107] ([107,108] )[108,109] ;[109,110] }[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body: FunctionDeclaration[0,120]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[14,15] name="y"
    body: BlockStatement[17,120]
      body[0]: IfStatement[31,63]
        test: Identifier[35,36] name="x"
        consequent: ReturnStatement[54,63]
          argument: Literal[61,62] value=3 raw="3"
      body[1]: IfStatement[76,110]
        test: Identifier[80,81] name="y"
        consequent: ReturnStatement[99,110]
          argument: CallExpression[106,109]
            callee: Identifier[106,107] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  if (x) return 3;
  if (y) return c();
}
```

## prints {"mode":"minify"}: code

```
function f(x,y){if(x)return 3;if(y)return c()}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
function f(f,n){if(f)return 3;if(n)return c()}
```

## prints {"mode":"copy"}: code

```
function f(x, y) {
            if (x)
                return 3;
            if (y)
                return c();
        }

```
