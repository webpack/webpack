## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] num[20,21] }[21,22] name[22,29] .[29,30] name[30,33] ([33,34] ([34,35] {[35,36] name[36,45] :[45,46] {[46,47] name[47,67] :[67,68] num[68,69] }[69,70] ,[70,71] name[71,72] :[72,73] name[73,74] ([74,75] )[75,76] }[76,77] )[77,78] .[78,79] name[79,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,22]
      body: ReturnStatement[13,21]
        argument: Literal[20,21] value=1 raw="1"
  body[1]: ExpressionStatement[22,101]
    expression: CallExpression[22,100]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments: MemberExpression[34,99]
        object: ObjectExpression[35,77]
          properties[0]: Property[36,70] kind="init"
            key: Identifier[36,45] name="__proto__"
            value: ObjectExpression[46,70]
              properties: Property[47,69] kind="init"
                key: Identifier[47,67] name="veryLongPropertyName"
                value: Literal[68,69] value=7 raw="7"
          properties[1]: Property[71,76] kind="init"
            key: Identifier[71,72] name="a"
            value: CallExpression[73,76]
              callee: Identifier[73,74] name="f"
        property: Identifier[79,99] name="veryLongPropertyName"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return 1;
}
console.log(
  { __proto__: { veryLongPropertyName: 7 }, a: f() }.veryLongPropertyName
);
```

## prints {"mode":"minify"}: code

```
function f(){return 1}console.log({__proto__:{veryLongPropertyName:7},a:f()}.veryLongPropertyName);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return 1}console.log({__proto__:{veryLongPropertyName:7},a:f()}.veryLongPropertyName);
```

## prints {"mode":"copy"}: code

```
function f(){return 1}console.log(({__proto__:{veryLongPropertyName:7},a:f()}).veryLongPropertyName);

```
