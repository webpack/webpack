## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,10] ([10,11] )[11,12] {[12,13] return[13,19] this[20,24] ==/!=/===/!==[24,27] name[27,28] }[28,29] }[29,30] ;[30,31] function[31,39] name[40,41] ([41,42] name[42,43] )[43,44] {[44,45] const[45,50] name[51,52] =[52,53] name[53,54] .[54,55] name[55,58] ;[58,59] return[59,65] name[66,67] ([67,68] )[68,69] }[69,70] name[70,77] .[77,78] name[78,81] ([81,82] name[82,83] ([83,84] name[84,85] )[85,86] )[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="var"
    declarations: VariableDeclarator[4,30]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,30]
        properties: Property[7,29] method kind="init"
          key: Identifier[7,10] name="get"
          value: FunctionExpression[10,29]
            body: BlockStatement[12,29]
              body: ReturnStatement[13,28]
                argument: BinaryExpression[20,28] operator="==="
                  left: ThisExpression[20,24]
                  right: Identifier[27,28] name="o"
  body[1]: FunctionDeclaration[31,70]
    id: Identifier[40,41] name="h"
    params: Identifier[42,43] name="t"
    body: BlockStatement[44,70]
      body[0]: VariableDeclaration[45,59] kind="const"
        declarations: VariableDeclarator[51,58]
          id: Identifier[51,52] name="y"
          init: MemberExpression[53,58]
            object: Identifier[53,54] name="t"
            property: Identifier[55,58] name="get"
      body[1]: ReturnStatement[59,69]
        argument: CallExpression[66,69]
          callee: Identifier[66,67] name="y"
  body[2]: ExpressionStatement[70,87]
    expression: CallExpression[70,87]
      callee: MemberExpression[70,81]
        object: Identifier[70,77] name="console"
        property: Identifier[78,81] name="log"
      arguments: CallExpression[82,86]
        callee: Identifier[82,83] name="h"
        arguments: Identifier[84,85] name="o"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    get() {
      return this === o;
    }
  };
function h(t) {
  const y = t.get;
  return y();
}
console.log(h(o));
```

## prints {"mode":"minify"}: code

```
var o={get(){return this===o}};function h(t){const y=t.get;return y()}console.log(h(o));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
var o={get(){return this===o}};function h(t){return(0,t.get)()}console.log(h(o));
```

## prints {"mode":"copy"}: code

```
var o={get(){return this===o}};function h(t){const y=t.get;return y()}console.log(h(o))
```
