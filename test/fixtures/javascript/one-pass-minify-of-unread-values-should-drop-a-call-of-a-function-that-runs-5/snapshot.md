## tokenizes: tokens

```
([0,1] name[1,6] function[7,15] ([15,16] )[16,17] {[17,18] return[18,24] num[25,26] }[26,27] )[27,28] ([28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: CallExpression[0,30]
      callee: FunctionExpression[1,27] async
        body: BlockStatement[17,27]
          body: ReturnStatement[18,26]
            argument: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  async function() {
    return 1;
  }
)();
```

## prints {"mode":"minify"}: code

```
(async function(){return 1})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(async function(){return 1})();
```

## prints {"mode":"copy"}: code

```
(async function(){return 1})()
```
