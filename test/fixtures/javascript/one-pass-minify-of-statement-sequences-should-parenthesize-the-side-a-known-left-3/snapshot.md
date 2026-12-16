## tokenizes: tokens

```
if[0,2] ([2,3] num[3,4] ||[4,6] function[6,14] ([14,15] )[15,16] {[16,17] name[17,24] .[24,25] name[25,28] ([28,29] num[29,30] )[30,31] }[31,32] ([32,33] )[33,34] )[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: IfStatement[0,36]
    test: LogicalExpression[3,34] operator="||"
      left: Literal[3,4] value=0 raw="0"
      right: CallExpression[6,34]
        callee: FunctionExpression[6,32]
          body: BlockStatement[16,32]
            body: ExpressionStatement[17,31]
              expression: CallExpression[17,31]
                callee: MemberExpression[17,28]
                  object: Identifier[17,24] name="console"
                  property: Identifier[25,28] name="log"
                arguments: Literal[29,30] value=3 raw="3"
    consequent: EmptyStatement[35,36]
```

## prints {"mode":"beautify"}: code

```
if (
  0 ||
    function () {
      console.log(3);
    }()
) ;
```

## prints {"mode":"minify"}: code

```
if(0||function(){console.log(3)}());
```

## prints {"mode":"minify","compress":{}}: code

```
(function(){console.log(3)})();
```

## prints {"mode":"copy"}: code

```
if(0||function(){console.log(3)}());
```
