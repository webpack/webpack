## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] comment[6,55|8,53|6,8]/* ([56,57] name[57,58] ,[58,59] name[60,61] )[61,62] =>[63,65] {[66,67] comment[68,117|70,117|68,70]// name[120,127] .[127,128] name[128,131] ([131,132] name[132,133] +/-[134,135] name[136,137] )[137,138] ;[138,139] }[140,141] )[142,143] ([143,144] )[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body: ExpressionStatement[0,145]
    expression: AssignmentExpression[0,145] operator="="
      left: Identifier[0,1] name="a"
      right: CallExpression[4,145]
        callee: ArrowFunctionExpression[56,141]
          params[0]: Identifier[57,58] name="a"
          params[1]: Identifier[60,61] name="b"
          body: BlockStatement[66,141]
            body: ExpressionStatement[120,139]
              expression: CallExpression[120,138]
                callee: MemberExpression[120,131]
                  object: Identifier[120,127] name="console"
                  property: Identifier[128,131] name="log"
                arguments: BinaryExpression[132,137] operator="+"
                  left: Identifier[132,133] name="a"
                  right: Identifier[136,137] name="b"
```

## prints {"mode":"beautify"}: code

```
a =
  (
    (a, b) => {
      console.log(a + b);
    }
  )();
```

## prints {"mode":"minify"}: code

```
a=((a,b)=>{console.log(a+b)})();
```

## prints {"mode":"copy"}: code

```
a = (
/**
 * @param {number} a
 * @param {number} b
 */
(a, b) => { // <-- in editor hints apply the types to a and b
  console.log(a + b);
}
)()

```
