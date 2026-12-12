## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] function[5,13] ([14,15] name[15,16] )[16,17] {[18,19] [[20,21] ([21,22] name[22,23] )[23,24] ][24,25] =[26,27] [[28,29] num[29,30] ][30,31] }[32,33] )[33,34] =>[35,37] {[38,39] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: ArrowFunctionExpression[0,40]
      params: AssignmentPattern[1,33]
        left: Identifier[1,2] name="a"
        right: FunctionExpression[5,33]
          params: Identifier[15,16] name="a"
          body: BlockStatement[18,33]
            body: ExpressionStatement[20,31]
              expression: AssignmentExpression[20,31] operator="="
                left: ArrayPattern[20,25]
                  elements: Identifier[22,23] name="a"
                right: ArrayExpression[28,31]
                  elements: Literal[29,30] value=0 raw="0"
      body: BlockStatement[38,40]
```

## prints {"mode":"beautify"}: code

```
(
  a =
    function(a) {
      [a] = [0];
    }
) => {};
```

## prints {"mode":"minify"}: code

```
(a=function(a){[a]=[0]})=>{};
```

## prints {"mode":"copy"}: code

```
(a = function (a) { [(a)] = [0] }) => {}

```
