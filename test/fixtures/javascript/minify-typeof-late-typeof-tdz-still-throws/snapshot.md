## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] string[18,29|19,28]="undefined" ;[29,30] try[30,33] {[33,34] name[34,41] .[41,42] name[42,45] ([45,46] typeof[46,52] name[53,58] ==/!=/===/!==[58,61] name[61,62] )[62,63] ;[63,64] name[64,67] name[68,73] }[73,74] catch[74,79] ([79,80] name[80,85] )[85,86] {[86,87] name[87,94] .[94,95] name[95,98] ([98,99] name[99,104] .[104,105] name[105,109] )[109,110] }[110,111] }[111,112] )[112,113] ([113,114] )[114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body: ExpressionStatement[0,116]
    expression: CallExpression[0,115]
      callee: FunctionExpression[1,112]
        body: BlockStatement[11,112]
          body[0]: VariableDeclaration[12,30] kind="var"
            declarations: VariableDeclarator[16,29]
              id: Identifier[16,17] name="U"
              init: Literal[18,29] value="undefined" raw="\"undefined\""
          body[1]: TryStatement[30,111]
            block: BlockStatement[33,74]
              body[0]: ExpressionStatement[34,64]
                expression: CallExpression[34,63]
                  callee: MemberExpression[34,45]
                    object: Identifier[34,41] name="console"
                    property: Identifier[42,45] name="log"
                  arguments: BinaryExpression[46,62] operator="==="
                    left: UnaryExpression[46,58] prefix operator="typeof"
                      argument: Identifier[53,58] name="value"
                    right: Identifier[61,62] name="U"
              body[1]: VariableDeclaration[64,73] kind="let"
                declarations: VariableDeclarator[68,73]
                  id: Identifier[68,73] name="value"
            handler: CatchClause[74,111]
              param: Identifier[80,85] name="error"
              body: BlockStatement[86,111]
                body: ExpressionStatement[87,110]
                  expression: CallExpression[87,110]
                    callee: MemberExpression[87,98]
                      object: Identifier[87,94] name="console"
                      property: Identifier[95,98] name="log"
                    arguments: MemberExpression[99,109]
                      object: Identifier[99,104] name="error"
                      property: Identifier[105,109] name="name"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var U = "undefined";
    try {
      console.log(typeof value === U);
      let value;
    } catch (error) {
      console.log(error.name);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var U="undefined";try{console.log(typeof value===U);let value}catch(error){console.log(error.name)}})();
```

## prints {"compress":{"defaults":true,"passes":2,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
try{console.log(typeof value>`u`);let value}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
(function(){var U="undefined";try{console.log(typeof value===U);let value}catch(error){console.log(error.name)}})();

```

## prints {"mode":"minify","compress":{"pure_getters":false},"mangle":false,"module":false}: code

```
try{console.log(typeof value>"u");let value}catch(error){console.log(error.name)}
```
