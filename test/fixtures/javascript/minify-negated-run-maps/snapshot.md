## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] if[26,28] ([29,30] !/~[30,31] name[31,32] ||[33,35] !/~[36,37] name[37,38] ||[39,41] !/~[42,43] name[43,44] )[44,45] return[46,52] ;[52,53] throw[58,63] num[64,65] ;[65,66] }[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    body: BlockStatement[20,68]
      body[0]: IfStatement[26,53]
        test: LogicalExpression[30,44] operator="||"
          left: LogicalExpression[30,38] operator="||"
            left: UnaryExpression[30,32] prefix operator="!"
              argument: Identifier[31,32] name="a"
            right: UnaryExpression[36,38] prefix operator="!"
              argument: Identifier[37,38] name="b"
          right: UnaryExpression[42,44] prefix operator="!"
            argument: Identifier[43,44] name="c"
        consequent: ReturnStatement[46,53]
      body[1]: ThrowStatement[58,66]
        argument: Literal[64,65] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g(a, b, c) {
  if (!a || !b || !c) return;
  throw 0;
}
```

## prints {"mode":"minify"}: code

```
function g(a,b,c){if(!a||!b||!c)return;throw 0}
```

## prints {"mode":"minify","ecma":2020,"mangle":false}: code

```
function g(a,b,c){if(a&&b&&c)throw 0}
```

## prints {"mode":"minify","ecma":2020,"mangle":true}: code

```
function g(n,r,t){if(n&&r&&t)throw 0}
```

## prints {"mode":"copy"}: code

```
function g(a, b, c) {
    if (!a || !b || !c) return;
    throw 0;
}

```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020,"map":true}: code

```
function g(a,b,c){if(a&&b&&c)throw 0}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020,"map":true}: map

```
1:0 function  <- 1:0
1:9 g( <- 1:9 g
1:11 a, <- 1:11 a
1:13 b, <- 1:14 b
1:15 c){ <- 1:17 c
1:18 if( <- 2:4
1:21 a&& <- 2:9 a
1:24 b&& <- 2:15 b
1:27 c) <- 2:21 c
1:29 throw  <- 3:4
1:35 0} <- 3:10
```
