## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] {[14,15] name[20,25] *[26,27] name[27,35] ([35,36] name[36,39] )[39,40] {[41,42] for[51,54] ([55,56] const[56,61] name[62,64] name[65,67] name[68,71] )[71,72] {[73,74] name[87,92] name[93,98] this[99,103] .[103,104] name[104,109] ([109,110] name[110,112] )[112,113] ;[113,114] }[123,124] }[129,130] }[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: VariableDeclaration[0,133] kind="const"
    declarations: VariableDeclarator[6,132]
      id: Identifier[6,11] name="query"
      init: ObjectExpression[14,132]
        properties: Property[20,130] method kind="init"
          key: Identifier[27,35] name="queryAll"
          value: FunctionExpression[35,130] generator async
            params: Identifier[36,39] name="ids"
            body: BlockStatement[41,130]
              body: ForOfStatement[51,124]
                left: VariableDeclaration[56,64] kind="const"
                  declarations: VariableDeclarator[62,64]
                    id: Identifier[62,64] name="id"
                right: Identifier[68,71] name="ids"
                body: BlockStatement[73,124]
                  body: ExpressionStatement[87,114]
                    expression: YieldExpression[87,113]
                      argument: AwaitExpression[93,113]
                        argument: CallExpression[99,113]
                          callee: MemberExpression[99,109]
                            object: ThisExpression[99,103]
                            property: Identifier[104,109] name="query"
                          arguments: Identifier[110,112] name="id"
```

## prints {"mode":"beautify"}: code

```
const query =
  {
    async* queryAll(ids) {
      for (const id of ids) {
        yield await this.query(id);
      }
    }
  };
```

## prints {"mode":"minify"}: code

```
const query={async*queryAll(ids){for(const id of ids){yield await this.query(id)}}};
```

## prints {"mode":"copy"}: code

```
const query = {
    async *queryAll(ids) {
        for (const id of ids) {
            yield await this.query(id);
        }
    }
};

```
