## blanks: code

```
function handler(                   event       )       {
	this.focus();
}
function only(            ) {}
const method = {
	click(               x        ) {
		return x;
	}
};

```

## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[36,41] )[48,49] {[56,57] this[59,63] .[63,64] name[64,69] ([69,70] )[70,71] ;[71,72] }[73,74] function[75,83] name[84,88] ([88,89] )[101,102] {[103,104] }[104,105] const[106,111] name[112,118] =[119,120] {[121,122] name[124,129] ([129,130] name[145,146] )[154,155] {[156,157] return[160,166] name[167,168] ;[168,169] }[171,172] }[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,16] name="handler"
    params: Identifier[36,41] name="event"
    body: BlockStatement[56,74]
      body: ExpressionStatement[59,72]
        expression: CallExpression[59,71]
          callee: MemberExpression[59,69]
            object: ThisExpression[59,63]
            property: Identifier[64,69] name="focus"
  body[1]: FunctionDeclaration[75,105]
    id: Identifier[84,88] name="only"
    body: BlockStatement[103,105]
  body[2]: VariableDeclaration[106,175] kind="const"
    declarations: VariableDeclarator[112,174]
      id: Identifier[112,118] name="method"
      init: ObjectExpression[121,174]
        properties: Property[124,172] method kind="init"
          key: Identifier[124,129] name="click"
          value: FunctionExpression[129,172]
            params: Identifier[145,146] name="x"
            body: BlockStatement[156,172]
              body: ReturnStatement[160,169]
                argument: Identifier[167,168] name="x"
```

## prints {"mode":"beautify"}: code

```
function handler(event) {
  this.focus();
}
function only() {}
const method = {
  click(x) {
    return x;
  },
};
```

## prints {"mode":"minify"}: code

```
function handler(event){this.focus()}function only(){}const method={click(x){return x}};
```

## prints {"mode":"copy"}: code

```
function handler(                   event       )       {
	this.focus();
}
function only(            ) {}
const method = {
	click(               x        ) {
		return x;
	}
};

```
