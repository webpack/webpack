## tokenizes: tokens

```
name[0,11] .[11,12] name[12,19] ([19,20] string[23,56|24,55]="mongodb://localhost:27017/posts" ,[56,57] ([60,61] name[61,64] ,[64,65] name[66,68] )[68,69] =>[70,72] {[73,74] name[79,85] .[85,86] name[86,91] ([91,92] null[92,96] ,[96,97] name[98,101] )[101,102] ;[102,103] name[108,110] .[110,111] name[111,116] ([116,117] )[117,118] ;[118,119] }[122,123] )[124,125] ;[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: ExpressionStatement[0,126]
    expression: CallExpression[0,125]
      callee: MemberExpression[0,19]
        object: Identifier[0,11] name="MongoClient"
        property: Identifier[12,19] name="connect"
      arguments[0]: Literal[23,56] value="mongodb://localhost:27017/posts" raw="\"mongodb://localhost:27017/posts\""
      arguments[1]: ArrowFunctionExpression[60,123]
        params[0]: Identifier[61,64] name="err"
        params[1]: Identifier[66,68] name="db"
        body: BlockStatement[73,123]
          body[0]: ExpressionStatement[79,103]
            expression: CallExpression[79,102]
              callee: MemberExpression[79,91]
                object: Identifier[79,85] name="assert"
                property: Identifier[86,91] name="equal"
              arguments[0]: Literal[92,96] raw="null"
              arguments[1]: Identifier[98,101] name="err"
          body[1]: ExpressionStatement[108,119]
            expression: CallExpression[108,118]
              callee: MemberExpression[108,116]
                object: Identifier[108,110] name="db"
                property: Identifier[111,116] name="close"
```

## prints {"mode":"beautify"}: code

```
MongoClient.connect(
  "mongodb://localhost:27017/posts",
  (err, db) => {
    assert.equal(null, err);
    db.close();
  }
);
```

## prints {"mode":"minify"}: code

```
MongoClient.connect("mongodb://localhost:27017/posts",(err,db)=>{assert.equal(null,err);db.close()});
```

## prints {"mode":"copy"}: code

```
MongoClient.connect(
  "mongodb://localhost:27017/posts",
  (err, db) => {
    assert.equal(null, err);
    db.close();
  }
);

```
