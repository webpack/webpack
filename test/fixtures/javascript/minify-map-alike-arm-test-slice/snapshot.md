## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] ([20,21] function[21,29] ([29,30] )[30,31] {[31,32] name[32,36] ([36,37] name[37,38] )[38,39] ;[39,40] return[40,46] name[47,52] ([52,53] name[53,54] )[54,55] }[55,56] )[56,57] ([57,58] )[58,59] ?[59,60] num[60,61] :[61,62] num[62,63] }[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: FunctionDeclaration[0,64]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,64]
      body: ReturnStatement[14,63]
        argument: ConditionalExpression[20,63]
          test: CallExpression[20,59]
            callee: FunctionExpression[21,56]
              body: BlockStatement[31,56]
                body[0]: ExpressionStatement[32,40]
                  expression: CallExpression[32,39]
                    callee: Identifier[32,36] name="side"
                    arguments: Identifier[37,38] name="o"
                body[1]: ReturnStatement[40,55]
                  argument: CallExpression[47,55]
                    callee: Identifier[47,52] name="other"
                    arguments: Identifier[53,54] name="o"
          consequent: Literal[60,61] value=1 raw="1"
          alternate: Literal[62,63] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  return function () {
    side(o);
    return other(o);
  }() ? 1 : 1;
}
```

## prints {"mode":"minify"}: code

```
function f(o){return function(){side(o);return other(o)}()?1:1}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o){return side(o),other(o),1}
```

## prints {"mode":"copy"}: code

```
function f(o){return(function(){side(o);return other(o)})()?1:1}

```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
function f(o){return side(o),other(o),1}
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 f( <- 1:9 f
1:11 o){ <- 1:11 o
1:14 return  <- 1:14
1:21 side( <- 1:32 side
1:26 o), <- 1:37 o
1:29 other( <- 1:47 other
1:35 o), <- 1:53 o
1:38 1} <- 1:60
```
