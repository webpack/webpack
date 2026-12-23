## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] ([11,12] function[12,20] ([20,21] )[21,22] {[22,23] string[23,35|24,34]="use strict" ;[35,36] class[36,41] name[42,43] {[43,44] name[44,50] name[51,56] =[56,57] this[57,61] }[61,62] return[62,68] name[69,70] .[70,71] name[71,76] ==/!=/===/!==[76,79] name[79,80] }[80,81] )[81,82] ([82,83] )[83,84] ;[84,85] name[85,92] .[92,93] name[93,96] ([96,97] name[97,103] )[103,104] ;[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: VariableDeclaration[0,85] kind="var"
    declarations: VariableDeclarator[4,84]
      id: Identifier[4,10] name="result"
      init: CallExpression[11,84]
        callee: FunctionExpression[12,81]
          body: BlockStatement[22,81]
            body[0]: ExpressionStatement[23,36] directive="use strict"
              expression: Literal[23,35] value="use strict" raw="\"use strict\""
            body[1]: ClassDeclaration[36,62]
              id: Identifier[42,43] name="C"
              body: ClassBody[43,62]
                body: PropertyDefinition[44,61] static
                  key: Identifier[51,56] name="value"
                  value: ThisExpression[57,61]
            body[2]: ReturnStatement[62,80]
              argument: BinaryExpression[69,80] operator="==="
                left: MemberExpression[69,76]
                  object: Identifier[69,70] name="C"
                  property: Identifier[71,76] name="value"
                right: Identifier[79,80] name="C"
  body[1]: ExpressionStatement[85,105]
    expression: CallExpression[85,104]
      callee: MemberExpression[85,96]
        object: Identifier[85,92] name="console"
        property: Identifier[93,96] name="log"
      arguments: Identifier[97,103] name="result"
```

## prints {"mode":"beautify"}: code

```
var result =
  function () {
    "use strict";
    class C {
      static value=this;
    }
    return C.value === C;
  }();
console.log(result);
```

## prints {"mode":"minify"}: code

```
var result=function(){"use strict";class C{static value=this}return C.value===C}();console.log(result);
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false,"module":false}: code

```
var result=function(){"use strict";class C{static value=this}return C.value===C}();console.log(result);
```

## prints {"mode":"copy"}: code

```
var result=(function(){"use strict";class C{static value=this}return C.value===C})();console.log(result);

```

## prints {"mode":"minify","compress":{"passes":10},"mangle":false,"module":false}: code

```
var result=function(){"use strict";class C{static value=this}return C.value===C}();console.log(result);
```

## prints {"mode":"minify","compress":{"passes":10},"mangle":true,"module":false}: code

```
var result=function(){"use strict";class s{static value=this}return s.value===s}();console.log(result);
```
