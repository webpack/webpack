## tokenizes: tokens

```
name[0,6] name[7,18] {[19,20] }[20,21] ;[21,22] export[24,30] default[31,38] name[39,45] {[46,47] }[47,48] ;[48,49] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: Identifier[0,6] name="struct"
  body[1]: ExpressionStatement[7,18]
    expression: Identifier[7,18] name="NotStructId"
  body[2]: BlockStatement[19,21]
  body[3]: EmptyStatement[21,22]
  body[4]: ExportDefaultDeclaration[24,45]
    declaration: Identifier[39,45] name="struct"
  body[5]: BlockStatement[46,48]
  body[6]: EmptyStatement[48,49]
```

## prints {"mode":"beautify"}: code

```
struct;
NotStructId;
{}

export default struct;
{}
```

## prints {"mode":"minify"}: code

```
struct;NotStructId;{}export default struct;{}
```

## prints {"mode":"copy"}: code

```
struct
NotStructId
{};

export default struct
{};


```
