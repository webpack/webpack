## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] name[18,23] *[24,25] name[25,33] ([33,34] name[34,37] )[37,38] {[39,40] for[49,52] ([53,54] const[54,59] name[60,62] name[63,65] name[66,69] )[69,70] {[71,72] name[85,90] name[91,96] this[97,101] .[101,102] name[102,107] ([107,108] name[108,110] )[110,111] ;[111,112] }[121,122] }[127,128] }[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: ClassDeclaration[0,130]
    id: Identifier[6,11] name="Query"
    body: ClassBody[12,130]
      body: MethodDefinition[18,128] kind="method"
        key: Identifier[25,33] name="queryAll"
        value: FunctionExpression[33,128] generator async
          params: Identifier[34,37] name="ids"
          body: BlockStatement[39,128]
            body: ForOfStatement[49,122]
              left: VariableDeclaration[54,62] kind="const"
                declarations: VariableDeclarator[60,62]
                  id: Identifier[60,62] name="id"
              right: Identifier[66,69] name="ids"
              body: BlockStatement[71,122]
                body: ExpressionStatement[85,112]
                  expression: YieldExpression[85,111]
                    argument: AwaitExpression[91,111]
                      argument: CallExpression[97,111]
                        callee: MemberExpression[97,107]
                          object: ThisExpression[97,101]
                          property: Identifier[102,107] name="query"
                        arguments: Identifier[108,110] name="id"
```

## prints {"mode":"beautify"}: code

```
class Query {
  async* queryAll(ids) {
    for (const id of ids) {
      yield await this.query(id);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class Query{async*queryAll(ids){for(const id of ids){yield await this.query(id)}}}
```

## prints {"mode":"copy"}: code

```
class Query {
    async *queryAll(ids) {
        for (const id of ids) {
            yield await this.query(id);
        }
    }
}

```
