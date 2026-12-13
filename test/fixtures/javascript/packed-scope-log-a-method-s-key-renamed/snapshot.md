## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] {[17,18] name[20,26] ([26,27] name[27,32] )[32,33] {[34,35] return[38,44] name[45,50] ;[50,51] }[53,54] }[55,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExportNamedDeclaration[0,57]
    declaration: VariableDeclaration[7,57] kind="const"
      declarations: VariableDeclarator[13,56]
        id: Identifier[13,14] name="o"
        init: ObjectExpression[17,56]
          properties: Property[20,54] method kind="init"
            key: Identifier[20,26] name="record"
            value: FunctionExpression[26,54]
              params: Identifier[27,32] name="entry"
              body: BlockStatement[34,54]
                body: ReturnStatement[38,51]
                  argument: Identifier[45,50] name="entry"
```

## prints {"mode":"beautify"}: code

```
export const o =
  {
    record(entry) {
      return entry;
    }
  };
```

## prints {"mode":"minify"}: code

```
export const o={record(entry){return entry}};
```

## prints {"mode":"copy"}: code

```
export const o = {
	record(entry) {
		return entry;
	}
};

```
