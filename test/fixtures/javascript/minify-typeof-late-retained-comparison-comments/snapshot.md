## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] string[18,29|19,28]="undefined" ;[29,30] function[30,38] name[39,44] ([44,45] name[45,50] )[50,51] {[51,52] return[52,58] typeof[59,65] name[66,71] comment[72,86|74,84|72,74]/* ==/!=/===/!==[87,90] name[91,92] }[92,93] name[93,100] .[100,101] name[101,104] ([104,105] name[105,110] ([110,111] name[111,120] )[120,121] ,[121,122] name[122,127] ([127,128] {[128,129] }[129,130] )[130,131] )[131,132] }[132,133] )[133,134] ([134,135] )[135,136] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body: ExpressionStatement[0,137]
    expression: CallExpression[0,136]
      callee: FunctionExpression[1,133]
        body: BlockStatement[11,133]
          body[0]: VariableDeclaration[12,30] kind="var"
            declarations: VariableDeclarator[16,29]
              id: Identifier[16,17] name="U"
              init: Literal[18,29] value="undefined" raw="\"undefined\""
          body[1]: FunctionDeclaration[30,93]
            id: Identifier[39,44] name="check"
            params: Identifier[45,50] name="value"
            body: BlockStatement[51,93]
              body: ReturnStatement[52,92]
                argument: BinaryExpression[59,92] operator="!=="
                  left: UnaryExpression[59,71] prefix operator="typeof"
                    argument: Identifier[66,71] name="value"
                  right: Identifier[91,92] name="U"
          body[2]: ExpressionStatement[93,132]
            expression: CallExpression[93,132]
              callee: MemberExpression[93,104]
                object: Identifier[93,100] name="console"
                property: Identifier[101,104] name="log"
              arguments[0]: CallExpression[105,121]
                callee: Identifier[105,110] name="check"
                arguments: Identifier[111,120] name="undefined"
              arguments[1]: CallExpression[122,131]
                callee: Identifier[122,127] name="check"
                arguments: ObjectExpression[128,130]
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

## prints {"compress":{"defaults":true,"passes":2,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"format":{"comments":"all"},"mode":"minify"}: code

```
!function(){function check(value){return typeof value/* keep RHS */!==`undefined`}console.log(check(void 0),check({}))}();
```

## prints {"mode":"copy"}: code

```
(function(){var U="undefined";function check(value){return typeof value /* keep RHS */ !== U}console.log(check(undefined),check({}))})();

```
