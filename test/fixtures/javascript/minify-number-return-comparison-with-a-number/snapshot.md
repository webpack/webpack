## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,31] ([31,32] name[32,37] )[37,38] {[39,40] return[41,47] name[48,53] |[54,55] num[56,57] ;[57,58] }[59,60] name[62,69] .[69,70] name[70,73] ([73,74] name[74,80] ([80,81] name[81,86] ([86,87] )[87,88] )[88,89] ==/!=/===/!==[90,93] num[94,96] )[96,97] ;[97,98] }[99,100] )[100,101] ([101,102] )[102,103] ;[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: ExpressionStatement[0,104]
    expression: CallExpression[0,103]
      callee: FunctionExpression[1,100]
        body: BlockStatement[13,100]
          body[0]: FunctionDeclaration[16,60]
            id: Identifier[25,31] name="helper"
            params: Identifier[32,37] name="value"
            body: BlockStatement[39,60]
              body: ReturnStatement[41,58]
                argument: BinaryExpression[48,57] operator="|"
                  left: Identifier[48,53] name="value"
                  right: Literal[56,57] value=0 raw="0"
          body[1]: ExpressionStatement[62,98]
            expression: CallExpression[62,97]
              callee: MemberExpression[62,73]
                object: Identifier[62,69] name="console"
                property: Identifier[70,73] name="log"
              arguments: BinaryExpression[74,96] operator="==="
                left: CallExpression[74,89]
                  callee: Identifier[74,80] name="helper"
                  arguments: CallExpression[81,88]
                    callee: Identifier[81,86] name="input"
                right: Literal[94,96] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function helper(value) {
      return value | 0;
    }
    console.log(helper(input()) === 10);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function helper(value){return value|0}console.log(helper(input())===10)})();
```

## prints {"mode":"minify","compress":{"inline":false,"reduce_vars":false,"reduce_funcs":false},"mangle":false}: code

```
!function(){function helper(value){return value|0}console.log(helper(input())==10)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function helper(value) { return value | 0; }
	console.log(helper(input()) === 10);
})();

```
