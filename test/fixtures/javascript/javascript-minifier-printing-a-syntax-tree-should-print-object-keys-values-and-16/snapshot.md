## tokenizes: tokens

```
delete[0,6] name[7,13] .[13,14] name[14,18] ;[18,19] try[19,22] {[22,23] name[23,30] .[30,31] name[31,34] ([34,35] name[35,41] .[41,42] name[42,46] ([46,47] {[47,48] name[48,49] :[49,50] num[50,51] ,[51,52] name[52,53] :[53,54] num[54,55] }[55,56] )[56,57] .[57,58] name[58,62] ([62,63] )[63,64] ,[64,65] name[66,72] .[72,73] name[73,79] ([79,80] {[80,81] name[81,82] :[82,83] num[83,84] }[84,85] )[85,86] .[86,87] name[87,91] ([91,92] )[92,93] ,[93,94] name[95,101] .[101,102] name[102,109] ([109,110] {[110,111] name[111,112] :[112,113] num[113,114] }[114,115] )[115,116] .[116,117] name[117,121] ([121,122] )[122,123] )[123,124] ;[124,125] }[125,126] catch[126,131] ([131,132] name[132,133] )[133,134] {[134,135] name[135,142] .[142,143] name[143,146] ([146,147] name[147,148] .[148,149] name[149,153] )[153,154] }[154,155] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: UnaryExpression[0,18] prefix operator="delete"
      argument: MemberExpression[7,18]
        object: Identifier[7,13] name="Object"
        property: Identifier[14,18] name="keys"
  body[1]: TryStatement[19,155]
    block: BlockStatement[22,126]
      body: ExpressionStatement[23,125]
        expression: CallExpression[23,124]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments[0]: CallExpression[35,64]
            callee: MemberExpression[35,62]
              object: CallExpression[35,57]
                callee: MemberExpression[35,46]
                  object: Identifier[35,41] name="Object"
                  property: Identifier[42,46] name="keys"
                arguments: ObjectExpression[47,56]
                  properties[0]: Property[48,51] kind="init"
                    key: Identifier[48,49] name="a"
                    value: Literal[50,51] value=1 raw="1"
                  properties[1]: Property[52,55] kind="init"
                    key: Identifier[52,53] name="b"
                    value: Literal[54,55] value=2 raw="2"
              property: Identifier[58,62] name="join"
          arguments[1]: CallExpression[66,93]
            callee: MemberExpression[66,91]
              object: CallExpression[66,86]
                callee: MemberExpression[66,79]
                  object: Identifier[66,72] name="Object"
                  property: Identifier[73,79] name="values"
                arguments: ObjectExpression[80,85]
                  properties: Property[81,84] kind="init"
                    key: Identifier[81,82] name="a"
                    value: Literal[83,84] value=3 raw="3"
              property: Identifier[87,91] name="join"
          arguments[2]: CallExpression[95,123]
            callee: MemberExpression[95,121]
              object: CallExpression[95,116]
                callee: MemberExpression[95,109]
                  object: Identifier[95,101] name="Object"
                  property: Identifier[102,109] name="entries"
                arguments: ObjectExpression[110,115]
                  properties: Property[111,114] kind="init"
                    key: Identifier[111,112] name="c"
                    value: Literal[113,114] value=4 raw="4"
              property: Identifier[117,121] name="join"
    handler: CatchClause[126,155]
      param: Identifier[132,133] name="e"
      body: BlockStatement[134,155]
        body: ExpressionStatement[135,154]
          expression: CallExpression[135,154]
            callee: MemberExpression[135,146]
              object: Identifier[135,142] name="console"
              property: Identifier[143,146] name="log"
            arguments: MemberExpression[147,153]
              object: Identifier[147,148] name="e"
              property: Identifier[149,153] name="name"
```

## prints {"mode":"beautify"}: code

```
delete Object.keys;
try {
  console.log(
    Object.keys({ a: 1, b: 2 }).join(),
    Object.values({ a: 3 }).join(),
    Object.entries({ c: 4 }).join()
  );
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
delete Object.keys;try{console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join())}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
delete Object.keys;try{console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join())}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
delete Object.keys;try{console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());}catch(e){console.log(e.name)}
```
