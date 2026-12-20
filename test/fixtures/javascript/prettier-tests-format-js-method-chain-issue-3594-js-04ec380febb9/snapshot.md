## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] name[16,21] ([21,22] string[22,28|23,27]="/foo" )[28,29] ;[29,30] name[31,38] .[40,41] name[41,45] ([45,46] name[46,54] =>[55,57] name[58,66] .[66,67] name[67,71] ([71,72] )[72,73] )[73,74] .[76,77] name[77,81] ([81,82] name[82,86] =>[87,89] name[90,103] ([103,104] name[104,108] .[108,109] name[109,113] .[113,114] name[114,120] )[120,121] )[121,122] ;[122,123] name[125,128] name[129,135] =[136,137] new[138,141] name[142,148] ([148,149] null[149,153] ,[153,154] name[155,159] )[159,160] .[165,166] name[166,171] ([171,172] name[172,176] .[176,177] name[177,182] )[182,183] .[188,189] name[189,193] ([193,194] name[194,198] .[198,199] name[199,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[6,29]
      id: Identifier[6,13] name="fetched"
      init: CallExpression[16,29]
        callee: Identifier[16,21] name="fetch"
        arguments: Literal[22,28] value="/foo" raw="\"/foo\""
  body[1]: ExpressionStatement[31,123]
    expression: CallExpression[31,122]
      callee: MemberExpression[31,81]
        object: CallExpression[31,74]
          callee: MemberExpression[31,45]
            object: Identifier[31,38] name="fetched"
            property: Identifier[41,45] name="then"
          arguments: ArrowFunctionExpression[46,73] expression
            params: Identifier[46,54] name="response"
            body: CallExpression[58,73]
              callee: MemberExpression[58,71]
                object: Identifier[58,66] name="response"
                property: Identifier[67,71] name="json"
        property: Identifier[77,81] name="then"
      arguments: ArrowFunctionExpression[82,121] expression
        params: Identifier[82,86] name="json"
        body: CallExpression[90,121]
          callee: Identifier[90,103] name="processThings"
          arguments: MemberExpression[104,120]
            object: MemberExpression[104,113]
              object: Identifier[104,108] name="json"
              property: Identifier[109,113] name="data"
            property: Identifier[114,120] name="things"
  body[2]: VariableDeclaration[125,207] kind="let"
    declarations: VariableDeclarator[129,206]
      id: Identifier[129,135] name="column"
      init: CallExpression[138,206]
        callee: MemberExpression[138,193]
          object: CallExpression[138,183]
            callee: MemberExpression[138,171]
              object: NewExpression[138,160]
                callee: Identifier[142,148] name="Column"
                arguments[0]: Literal[149,153] raw="null"
                arguments[1]: Identifier[155,159] name="conn"
              property: Identifier[166,171] name="table"
            arguments: MemberExpression[172,182]
              object: Identifier[172,176] name="data"
              property: Identifier[177,182] name="table"
          property: Identifier[189,193] name="json"
        arguments: MemberExpression[194,205]
          object: Identifier[194,198] name="data"
          property: Identifier[199,205] name="column"
```

## prints {"mode":"beautify"}: code

```
const fetched = fetch("/foo");
fetched.then((response) => response.json()).then(
  (json) => processThings(json.data.things)
);

let column = new Column(null, conn).table(data.table).json(data.column);
```

## prints {"mode":"minify"}: code

```
const fetched=fetch("/foo");fetched.then(response=>response.json()).then(json=>processThings(json.data.things));let column=new Column(null,conn).table(data.table).json(data.column);
```

## prints {"mode":"copy"}: code

```
const fetched = fetch("/foo");
fetched
	.then(response => response.json())
	.then(json => processThings(json.data.things));

let column = new Column(null, conn)
    .table(data.table)
    .json(data.column);

```
