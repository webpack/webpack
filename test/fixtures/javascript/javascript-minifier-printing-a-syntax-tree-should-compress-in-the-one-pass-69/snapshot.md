## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] name[23,32] )[32,33] {[33,34] name[34,41] .[41,42] name[42,45] ([45,46] name[46,55] )[55,56] ;[56,57] name[57,58] ([58,59] )[59,60] }[60,61] function[61,69] name[70,71] ([71,72] )[72,73] {[73,74] return[74,80] name[81,82] ([82,83] )[83,84] }[84,85] function[85,93] name[94,95] ([95,96] )[96,97] {[97,98] name[98,107] ([107,108] )[108,109] }[109,110] name[110,111] ([111,112] )[112,113] }[113,114] )[114,115] ([115,116] )[116,117] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body: ExpressionStatement[0,117]
    expression: CallExpression[0,117]
      callee: FunctionExpression[1,114]
        body: BlockStatement[11,114]
          body[0]: FunctionDeclaration[12,61]
            id: Identifier[21,22] name="$"
            params: Identifier[23,32] name="same_name"
            body: BlockStatement[33,61]
              body[0]: ExpressionStatement[34,57]
                expression: CallExpression[34,56]
                  callee: MemberExpression[34,45]
                    object: Identifier[34,41] name="console"
                    property: Identifier[42,45] name="log"
                  arguments: Identifier[46,55] name="same_name"
              body[1]: ExpressionStatement[57,60]
                expression: CallExpression[57,60]
                  callee: Identifier[57,58] name="a"
          body[1]: FunctionDeclaration[61,85]
            id: Identifier[70,71] name="a"
            body: BlockStatement[73,85]
              body: ReturnStatement[74,84]
                argument: CallExpression[81,84]
                  callee: Identifier[81,82] name="b"
          body[2]: FunctionDeclaration[85,110]
            id: Identifier[94,95] name="b"
            body: BlockStatement[97,110]
              body: ExpressionStatement[98,109]
                expression: CallExpression[98,109]
                  callee: Identifier[98,107] name="same_name"
          body[3]: ExpressionStatement[110,113]
            expression: CallExpression[110,113]
              callee: Identifier[110,111] name="$"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function $(same_name) {
      console.log(same_name);
      a();
    }
    function a() {
      return b();
    }
    function b() {
      same_name();
    }
    $();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function $(same_name){console.log(same_name);a()}function a(){return b()}function b(){same_name()}$()})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
!function(){function b(){same_name()}console.log(void 0),b()}();
```

## prints {"mode":"copy"}: code

```
(function(){function $(same_name){console.log(same_name);a()}function a(){return b()}function b(){same_name()}$()})()
```
