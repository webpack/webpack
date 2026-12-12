## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] try[11,14] {[15,16] }[16,17] catch[18,23] ([24,25] name[25,26] )[26,27] {[28,29] try[30,33] {[34,35] }[35,36] catch[37,42] ([43,44] name[44,45] )[45,46] {[47,48] var[49,52] name[53,54] =[55,56] string[57,60|58,59]="e" }[61,62] }[63,64] function[65,73] name[74,75] ([75,76] )[76,77] {[78,79] if[80,82] ([83,84] num[84,85] )[85,86] {[87,88] try[89,92] {[93,94] name[95,96] ([96,97] )[97,98] }[99,100] catch[101,106] ([107,108] name[108,109] )[109,110] {[111,112] var[113,116] name[117,118] =[119,120] string[121,124|122,123]="e" }[125,126] }[127,128] return[129,135] typeof[136,142] name[143,144] }[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="e"
      init: Literal[8,9] value=1 raw="1"
  body[1]: TryStatement[11,64]
    block: BlockStatement[15,17]
    handler: CatchClause[18,64]
      param: Identifier[25,26] name="e"
      body: BlockStatement[28,64]
        body: TryStatement[30,62]
          block: BlockStatement[34,36]
          handler: CatchClause[37,62]
            param: Identifier[44,45] name="e"
            body: BlockStatement[47,62]
              body: VariableDeclaration[49,60] kind="var"
                declarations: VariableDeclarator[53,60]
                  id: Identifier[53,54] name="e"
                  init: Literal[57,60] value="e" raw="\"e\""
  body[2]: FunctionDeclaration[65,146]
    id: Identifier[74,75] name="f"
    body: BlockStatement[78,146]
      body[0]: IfStatement[80,128]
        test: Literal[84,85] value=0 raw="0"
        consequent: BlockStatement[87,128]
          body: TryStatement[89,126]
            block: BlockStatement[93,100]
              body: ExpressionStatement[95,98]
                expression: CallExpression[95,98]
                  callee: Identifier[95,96] name="x"
            handler: CatchClause[101,126]
              param: Identifier[108,109] name="e"
              body: BlockStatement[111,126]
                body: VariableDeclaration[113,124] kind="var"
                  declarations: VariableDeclarator[117,124]
                    id: Identifier[117,118] name="e"
                    init: Literal[121,124] value="e" raw="\"e\""
      body[1]: ReturnStatement[129,144]
        argument: UnaryExpression[136,144] prefix operator="typeof"
          argument: Identifier[143,144] name="e"
```

## prints {"mode":"beautify"}: code

```
var e = 1;
try {} catch (e) {
  try {} catch (e) {
    var e = "e";
  }
}
function f() {
  if (0) {
    try {
      x();
    } catch (e) {
      var e = "e";
    }
  }
  return typeof e;
}
```

## prints {"mode":"minify"}: code

```
var e=1;try{}catch(e){try{}catch(e){var e="e"}}function f(){if(0){try{x()}catch(e){var e="e"}}return typeof e}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var e=1;try{}catch(e){try{}catch(e){}}function f(){if(0)try{x()}catch(e){var e}return typeof e}
```

## prints {"mode":"copy"}: code

```
var e = 1; try {} catch (e) { try {} catch (e) { var e = "e" } } function f() { if (0) { try { x() } catch (e) { var e = "e" } } return typeof e }

```
