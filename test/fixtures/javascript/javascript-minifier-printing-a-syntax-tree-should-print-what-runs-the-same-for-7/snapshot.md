## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] ([8,9] )[9,10] {[10,11] var[11,14] name[15,16] =[16,17] name[17,21] ;[21,22] return[22,28] name[29,30] ([30,31] string[31,37|32,36]="this" )[37,38] ==/!=/===/!==[38,41] name[41,42] }[42,43] }[43,44] ;[44,45] name[45,52] .[52,53] name[53,56] ([56,57] name[57,58] .[58,59] name[59,60] ([60,61] )[61,62] )[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: VariableDeclaration[0,45] kind="var"
    declarations: VariableDeclarator[4,44]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,44]
        properties: Property[7,43] method kind="init"
          key: Identifier[7,8] name="h"
          value: FunctionExpression[8,43]
            body: BlockStatement[10,43]
              body[0]: VariableDeclaration[11,22] kind="var"
                declarations: VariableDeclarator[15,21]
                  id: Identifier[15,16] name="e"
                  init: Identifier[17,21] name="eval"
              body[1]: ReturnStatement[22,42]
                argument: BinaryExpression[29,42] operator="==="
                  left: CallExpression[29,38]
                    callee: Identifier[29,30] name="e"
                    arguments: Literal[31,37] value="this" raw="'this'"
                  right: Identifier[41,42] name="o"
  body[1]: ExpressionStatement[45,63]
    expression: CallExpression[45,63]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments: CallExpression[57,62]
        callee: MemberExpression[57,60]
          object: Identifier[57,58] name="o"
          property: Identifier[59,60] name="h"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    h() {
      var e = eval;
      return e("this") === o;
    }
  };
console.log(o.h());
```

## prints {"mode":"minify"}: code

```
var o={h(){var e=eval;return e("this")===o}};console.log(o.h());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
var o={h(){return(0,eval)("this")===o}};console.log(o.h());
```

## prints {"mode":"copy"}: code

```
var o={h(){var e=eval;return e('this')===o}};console.log(o.h())
```
