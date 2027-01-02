## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,17] )[17,18] {[19,20] name[22,28] .[28,29] name[29,33] =[34,35] function[36,44] ([45,46] )[46,47] {[48,49] return[50,56] this[57,61] .[61,62] name[62,67] ;[67,68] }[69,70] ;[70,71] name[73,80] .[80,81] name[81,84] ([84,85] name[85,91] .[91,92] name[92,96] ([96,97] )[97,98] ,[98,99] name[100,106] .[106,107] name[107,112] )[112,113] ;[113,114] }[115,116] )[116,117] ([117,118] {[118,119] name[120,125] :[125,126] num[127,128] }[129,130] )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body: ExpressionStatement[0,132]
    expression: CallExpression[0,131]
      callee: FunctionExpression[1,116]
        params: Identifier[11,17] name="target"
        body: BlockStatement[19,116]
          body[0]: ExpressionStatement[22,71]
            expression: AssignmentExpression[22,70] operator="="
              left: MemberExpression[22,33]
                object: Identifier[22,28] name="target"
                property: Identifier[29,33] name="read"
              right: FunctionExpression[36,70]
                body: BlockStatement[48,70]
                  body: ReturnStatement[50,68]
                    argument: MemberExpression[57,67]
                      object: ThisExpression[57,61]
                      property: Identifier[62,67] name="value"
          body[1]: ExpressionStatement[73,114]
            expression: CallExpression[73,113]
              callee: MemberExpression[73,84]
                object: Identifier[73,80] name="console"
                property: Identifier[81,84] name="log"
              arguments[0]: CallExpression[85,98]
                callee: MemberExpression[85,96]
                  object: Identifier[85,91] name="target"
                  property: Identifier[92,96] name="read"
              arguments[1]: MemberExpression[100,112]
                object: Identifier[100,106] name="target"
                property: Identifier[107,112] name="value"
      arguments: ObjectExpression[118,130]
        properties: Property[120,128] kind="init"
          key: Identifier[120,125] name="value"
          value: Literal[127,128] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
(
  function (target) {
    target.read = function () {
      return this.value;
    };
    console.log(target.read(), target.value);
  }
)({ value: 4 });
```

## prints {"mode":"minify"}: code

```
(function(target){target.read=function(){return this.value};console.log(target.read(),target.value)})({value:4});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(t){t.read=function(){return this.value},console.log(t.read(),t.value)}({value:4});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(target){target.read=function(){return this.value},console.log(target.read(),target.value)}({value:4});
```

## prints {"mode":"copy"}: code

```
(function (target) {
	target.read = function () { return this.value; };
	console.log(target.read(), target.value);
})({ value: 4 });

```
