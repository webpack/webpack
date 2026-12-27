## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] {[14,15] }[15,16] ;[16,17] var[18,21] name[22,28] =[29,30] ([31,32] )[32,33] =>[34,36] ([37,38] {[38,39] name[40,45] :[45,46] num[47,48] }[49,50] )[50,51] ;[51,52] var[53,56] name[57,63] =[64,65] name[66,72] ([72,73] name[73,80] )[80,81] ;[81,82] name[83,90] .[90,91] name[91,94] ([94,95] name[95,101] .[101,102] name[102,107] )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,11] name="options"
      init: ObjectExpression[14,16]
  body[1]: VariableDeclaration[18,52] kind="var"
    declarations: VariableDeclarator[22,51]
      id: Identifier[22,28] name="create"
      init: ArrowFunctionExpression[31,51] expression
        body: ObjectExpression[38,50]
          properties: Property[40,48] kind="init"
            key: Identifier[40,45] name="value"
            value: Literal[47,48] value=3 raw="3"
  body[2]: VariableDeclaration[53,82] kind="var"
    declarations: VariableDeclarator[57,81]
      id: Identifier[57,63] name="result"
      init: CallExpression[66,81]
        callee: Identifier[66,72] name="create"
        arguments: Identifier[73,80] name="options"
  body[3]: ExpressionStatement[83,109]
    expression: CallExpression[83,108]
      callee: MemberExpression[83,94]
        object: Identifier[83,90] name="console"
        property: Identifier[91,94] name="log"
      arguments: MemberExpression[95,107]
        object: Identifier[95,101] name="result"
        property: Identifier[102,107] name="value"
```

## prints {"mode":"beautify"}: code

```
var options = {};
var create = () => ({ value: 3 });
var result = create(options);
console.log(result.value);
```

## prints {"mode":"minify"}: code

```
var options={};var create=()=>({value:3});var result=create(options);console.log(result.value);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
console.log(3);
```

## prints {"mode":"copy"}: code

```
var options = {};
var create = () => ({ value: 3 });
var result = create(options);
console.log(result.value);

```
