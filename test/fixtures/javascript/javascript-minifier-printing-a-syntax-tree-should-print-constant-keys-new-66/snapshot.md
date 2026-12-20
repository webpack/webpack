## tokenizes: tokens

```
export[0,6] var[7,10] name[11,12] ;[12,13] ([13,14] function[14,22] name[23,24] ([24,25] )[25,26] {[26,27] ([27,28] name[28,29] ++/--[29,31] &&[31,33] name[33,34] ([34,35] )[35,36] )[36,37] .[37,38] name[38,39] ;[39,40] return[40,46] {[46,47] name[47,50] name[51,52] ([52,53] )[53,54] {[54,55] name[55,56] =[56,57] num[57,58] }[58,59] }[59,60] }[60,61] )[61,62] ([62,63] )[63,64] ;[64,65] ([65,66] function[66,74] ([74,75] )[75,76] {[76,77] ([77,78] function[78,86] ([86,87] name[87,88] )[88,89] {[89,90] name[90,91] =[91,92] name[92,93] &&[93,95] ([95,96] name[96,97] =[97,98] num[98,99] )[99,100] }[100,101] )[101,102] ([102,103] )[103,104] }[104,105] )[105,106] ([106,107] )[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    declaration: VariableDeclaration[7,13] kind="var"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="c"
  body[1]: ExpressionStatement[13,65]
    expression: CallExpression[13,64]
      callee: FunctionExpression[14,61]
        id: Identifier[23,24] name="f"
        body: BlockStatement[26,61]
          body[0]: ExpressionStatement[27,40]
            expression: MemberExpression[27,39]
              object: LogicalExpression[28,36] operator="&&"
                left: UpdateExpression[28,31] operator="--"
                  argument: Identifier[28,29] name="a"
                right: CallExpression[33,36]
                  callee: Identifier[33,34] name="f"
              property: Identifier[38,39] name="p"
          body[1]: ReturnStatement[40,60]
            argument: ObjectExpression[46,60]
              properties: Property[47,59] kind="get"
                key: Identifier[51,52] name="p"
                value: FunctionExpression[52,59]
                  body: BlockStatement[54,59]
                    body: ExpressionStatement[55,58]
                      expression: AssignmentExpression[55,58] operator="="
                        left: Identifier[55,56] name="c"
                        right: Literal[57,58] value=1 raw="1"
  body[2]: ExpressionStatement[65,108]
    expression: CallExpression[65,108]
      callee: FunctionExpression[66,105]
        body: BlockStatement[76,105]
          body: ExpressionStatement[77,104]
            expression: CallExpression[77,104]
              callee: FunctionExpression[78,101]
                params: Identifier[87,88] name="a"
                body: BlockStatement[89,101]
                  body: ExpressionStatement[90,100]
                    expression: AssignmentExpression[90,100] operator="="
                      left: Identifier[90,91] name="a"
                      right: LogicalExpression[92,100] operator="&&"
                        left: Identifier[92,93] name="a"
                        right: AssignmentExpression[96,99] operator="="
                          left: Identifier[96,97] name="c"
                          right: Literal[98,99] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export var c;
(
  function f() {
    (a-- && f()).p;
    return {
      get p() {
        c = 1;
      },
    };
  }
)();
(
  function () {
    (
      function (a) {
        a = a && (c = 2);
      }
    )();
  }
)();
```

## prints {"mode":"minify"}: code

```
export var c;(function f(){(a--&&f()).p;return{get p(){c=1}}})();(function(){(function(a){a=a&&(c=2)})()})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export var c;!function n(){return(a--&&n()).p,{get p(){c=1}}}();!function(n){n=n&&(c=2)}();
```

## prints {"mode":"copy"}: code

```
export var c;(function f(){(a--&&f()).p;return{get p(){c=1}}})();(function(){(function(a){a=a&&(c=2)})()})()
```
