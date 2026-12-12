## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] )[20,21] {[22,23] name[25,28] name[29,35] ;[35,36] name[38,44] =[45,46] ([47,48] )[48,49] =>[50,52] name[53,59] ;[59,60] name[62,69] .[69,70] name[70,73] ([73,74] name[74,80] ([80,81] )[81,82] ==/!=/===/!==[83,86] name[87,93] ,[93,94] name[95,101] .[101,102] name[102,106] )[106,107] ;[107,108] }[109,110] name[111,121] ([121,122] )[122,123] ;[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: FunctionDeclaration[0,110]
    id: Identifier[9,19] name="selfReader"
    body: BlockStatement[22,110]
      body[0]: VariableDeclaration[25,36] kind="let"
        declarations: VariableDeclarator[29,35]
          id: Identifier[29,35] name="reader"
      body[1]: ExpressionStatement[38,60]
        expression: AssignmentExpression[38,59] operator="="
          left: Identifier[38,44] name="reader"
          right: ArrowFunctionExpression[47,59] expression
            body: Identifier[53,59] name="reader"
      body[2]: ExpressionStatement[62,108]
        expression: CallExpression[62,107]
          callee: MemberExpression[62,73]
            object: Identifier[62,69] name="console"
            property: Identifier[70,73] name="log"
          arguments[0]: BinaryExpression[74,93] operator="==="
            left: CallExpression[74,82]
              callee: Identifier[74,80] name="reader"
            right: Identifier[87,93] name="reader"
          arguments[1]: MemberExpression[95,106]
            object: Identifier[95,101] name="reader"
            property: Identifier[102,106] name="name"
  body[1]: ExpressionStatement[111,124]
    expression: CallExpression[111,123]
      callee: Identifier[111,121] name="selfReader"
```

## prints {"mode":"beautify"}: code

```
function selfReader() {
  let reader;
  reader = () => reader;
  console.log(reader() === reader, reader.name);
}
selfReader();
```

## prints {"mode":"minify"}: code

```
function selfReader(){let reader;reader=()=>reader;console.log(reader()===reader,reader.name)}selfReader();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function selfReader(){let reader=()=>reader;console.log(reader()===reader,reader.name)}selfReader();
```

## prints {"mode":"copy"}: code

```
function selfReader() {
	let reader;
	reader = () => reader;
	console.log(reader() === reader, reader.name);
}
selfReader();

```
