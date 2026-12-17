## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] num[13,14] ][14,15] [[15,16] num[16,17] ][17,18] .[18,19] name[19,27] ([27,28] )[28,29] ,[29,30] [[31,32] this[32,36] ][36,37] [[37,38] num[38,39] ][39,40] ==/!=/===/!==[41,44] this[45,49] ,[49,50] [[51,52] function[52,60] ([60,61] )[61,62] {[62,63] return[63,69] num[70,71] }[71,72] ([72,73] )[73,74] ][74,75] [[75,76] num[76,77] ][77,78] .[78,79] name[79,86] ([86,87] )[87,88] )[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: ExpressionStatement[0,89]
    expression: CallExpression[0,89]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,29]
        callee: MemberExpression[12,27]
          object: MemberExpression[12,18] computed
            object: ArrayExpression[12,15]
              elements: Literal[13,14] value=1 raw="1"
            property: Literal[16,17] value=0 raw="0"
          property: Identifier[19,27] name="toString"
      arguments[1]: BinaryExpression[31,49] operator="==="
        left: MemberExpression[31,40] computed
          object: ArrayExpression[31,37]
            elements: ThisExpression[32,36]
          property: Literal[38,39] value=0 raw="0"
        right: ThisExpression[45,49]
      arguments[2]: CallExpression[51,88]
        callee: MemberExpression[51,86]
          object: MemberExpression[51,78] computed
            object: ArrayExpression[51,75]
              elements: CallExpression[52,74]
                callee: FunctionExpression[52,72]
                  body: BlockStatement[62,72]
                    body: ReturnStatement[63,71]
                      argument: Literal[70,71] value=2 raw="2"
            property: Literal[76,77] value=0 raw="0"
          property: Identifier[79,86] name="toFixed"
```

## prints {"mode":"beautify"}: code

```
console.log(
  [1][0].toString(),
  [this][0] === this,
  [
    function () {
      return 2;
    }()
  ][0]
    .toFixed()
);
```

## prints {"mode":"minify"}: code

```
console.log([1][0].toString(),[this][0]===this,[function(){return 2}()][0].toFixed());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("1",this===this,2..toFixed());
```

## prints {"mode":"copy"}: code

```
console.log([1][0].toString(), [this][0] === this, [function(){return 2}()][0].toFixed())
```
