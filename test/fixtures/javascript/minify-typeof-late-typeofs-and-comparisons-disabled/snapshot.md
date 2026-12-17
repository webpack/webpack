## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] string[18,29|19,28]="undefined" ;[29,30] function[30,38] name[39,44] ([44,45] name[45,50] )[50,51] {[51,52] return[52,58] typeof[59,65] name[66,71] ==/!=/===/!==[71,74] name[74,75] }[75,76] name[76,83] .[83,84] name[84,87] ([87,88] name[88,93] ([93,94] name[94,103] )[103,104] ,[104,105] name[105,110] ([110,111] {[111,112] }[112,113] )[113,114] )[114,115] }[115,116] )[116,117] ([117,118] )[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body: ExpressionStatement[0,120]
    expression: CallExpression[0,119]
      callee: FunctionExpression[1,116]
        body: BlockStatement[11,116]
          body[0]: VariableDeclaration[12,30] kind="var"
            declarations: VariableDeclarator[16,29]
              id: Identifier[16,17] name="U"
              init: Literal[18,29] value="undefined" raw="\"undefined\""
          body[1]: FunctionDeclaration[30,76]
            id: Identifier[39,44] name="check"
            params: Identifier[45,50] name="value"
            body: BlockStatement[51,76]
              body: ReturnStatement[52,75]
                argument: BinaryExpression[59,75] operator="!=="
                  left: UnaryExpression[59,71] prefix operator="typeof"
                    argument: Identifier[66,71] name="value"
                  right: Identifier[74,75] name="U"
          body[2]: ExpressionStatement[76,115]
            expression: CallExpression[76,115]
              callee: MemberExpression[76,87]
                object: Identifier[76,83] name="console"
                property: Identifier[84,87] name="log"
              arguments[0]: CallExpression[88,104]
                callee: Identifier[88,93] name="check"
                arguments: Identifier[94,103] name="undefined"
              arguments[1]: CallExpression[105,114]
                callee: Identifier[105,110] name="check"
                arguments: ObjectExpression[111,113]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var U = "undefined";
    function check(value) {
      return typeof value !== U;
    }
    console.log(check(undefined), check({}));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var U="undefined";function check(value){return typeof value!==U}console.log(check(undefined),check({}))})();
```

## prints {"compress":{"defaults":true,"passes":2,"pure_getters":false,"typeofs":false,"comparisons":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
!function(){function check(value){return typeof value!==`undefined`}console.log(check(void 0),check({}))}();
```

## prints {"mode":"copy"}: code

```
(function(){var U="undefined";function check(value){return typeof value!==U}console.log(check(undefined),check({}))})();

```
