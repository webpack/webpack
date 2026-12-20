## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] name[14,17] :[17,18] num[19,21] }[22,23] ;[23,24] const[25,30] name[31,34] =[35,36] name[37,40] ?.[40,42] name[42,45] .[45,46] name[46,54] ([54,55] )[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] string[70,75|71,74]="val" ,[75,76] name[77,80] )[80,81] ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,9] name="obj"
      init: ObjectExpression[12,23]
        properties: Property[14,21] kind="init"
          key: Identifier[14,17] name="key"
          value: Literal[19,21] value=42 raw="42"
  body[1]: VariableDeclaration[25,57] kind="const"
    declarations: VariableDeclarator[31,56]
      id: Identifier[31,34] name="val"
      init: ChainExpression[37,56]
        expression: CallExpression[37,56]
          callee: MemberExpression[37,54]
            object: MemberExpression[37,45] optional
              object: Identifier[37,40] name="obj"
              property: Identifier[42,45] name="key"
            property: Identifier[46,54] name="toString"
  body[2]: ExpressionStatement[58,82]
    expression: CallExpression[58,81]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments[0]: Literal[70,75] value="val" raw="\"val\""
      arguments[1]: Identifier[77,80] name="val"
```

## prints {"mode":"beautify"}: code

```
const obj = { key: 42 };
const val = obj?.key.toString();
console.log("val", val);
```

## prints {"mode":"minify"}: code

```
const obj={key:42};const val=obj?.key.toString();console.log("val",val);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
console.log("val","42");
```

## prints {"mode":"copy"}: code

```
const obj = { key: 42 };
const val = obj?.key.toString();
console.log("val", val);

```
