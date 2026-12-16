## tokenizes: tokens

```
comment[0,50|2,50|0,2]// name[51,55] .[55,56] name[56,60] ([60,61] )[61,62] .[62,63] name[63,66] ([66,67] string[67,72|68,71]="foo" ,[72,73] {[74,75] name[78,82] :[82,83] {[84,85] name[90,95] :[95,96] {[97,98] name[105,111] :[111,112] true[113,117] }[122,123] }[126,127] }[128,129] ,[129,130] {[131,132] name[133,140] :[140,141] {[142,143] name[144,149] :[149,150] true[151,155] }[156,157] }[158,159] ,[159,160] ([161,162] )[162,163] =>[164,166] {[167,168] }[168,169] )[169,170] ;[170,171] comment[174,224|176,224|174,176]// name[225,227] .[227,228] name[228,238] ([238,239] string[239,259|240,258]="indexOptionDefault" )[259,260] .[260,261] name[261,272] ([272,273] {[273,274] name[275,276] :[276,277] num[278,279] }[280,281] ,[281,282] {[283,284] name[287,306] :[306,307] true[308,312] ,[312,313] name[316,317] :[317,318] num[319,320] ,[320,321] name[324,332] :[332,333] num[334,338] }[339,340] ,[340,341] function[342,350] ([350,351] name[351,354] )[354,355] {[356,357] name[360,364] .[364,365] name[365,370] ([370,371] null[371,375] ,[375,376] name[377,380] )[380,381] ;[381,382] name[385,389] .[389,390] name[390,399] ([399,400] {[400,401] name[402,403] :[403,404] num[405,406] ,[406,407] name[408,416] :[416,417] num[418,422] }[423,424] ,[424,425] name[426,439] .[439,440] name[440,452] )[452,453] ;[453,454] name[458,464] .[464,465] name[465,470] ([470,471] )[471,472] ;[472,473] name[476,480] ([480,481] )[481,482] ;[482,483] }[484,485] )[485,486] ;[486,487] end=487
```

## parses: tree

```
Program[0,487] sourceType="module"
  body[0]: ExpressionStatement[51,171]
    expression: CallExpression[51,170]
      callee: MemberExpression[51,66]
        object: CallExpression[51,62]
          callee: MemberExpression[51,60]
            object: Identifier[51,55] name="beep"
            property: Identifier[56,60] name="boop"
        property: Identifier[63,66] name="baz"
      arguments[0]: Literal[67,72] value="foo" raw="\"foo\""
      arguments[1]: ObjectExpression[74,129]
        properties: Property[78,127] kind="init"
          key: Identifier[78,82] name="some"
          value: ObjectExpression[84,127]
            properties: Property[90,123] kind="init"
              key: Identifier[90,95] name="thing"
              value: ObjectExpression[97,123]
                properties: Property[105,117] kind="init"
                  key: Identifier[105,111] name="nested"
                  value: Literal[113,117] value=true raw="true"
      arguments[2]: ObjectExpression[131,159]
        properties: Property[133,157] kind="init"
          key: Identifier[133,140] name="another"
          value: ObjectExpression[142,157]
            properties: Property[144,155] kind="init"
              key: Identifier[144,149] name="thing"
              value: Literal[151,155] value=true raw="true"
      arguments[3]: ArrowFunctionExpression[161,169]
        body: BlockStatement[167,169]
  body[1]: ExpressionStatement[225,487]
    expression: CallExpression[225,486]
      callee: MemberExpression[225,272]
        object: CallExpression[225,260]
          callee: MemberExpression[225,238]
            object: Identifier[225,227] name="db"
            property: Identifier[228,238] name="collection"
          arguments: Literal[239,259] value="indexOptionDefault" raw="'indexOptionDefault'"
        property: Identifier[261,272] name="createIndex"
      arguments[0]: ObjectExpression[273,281]
        properties: Property[275,279] kind="init"
          key: Identifier[275,276] name="a"
          value: Literal[278,279] value=1 raw="1"
      arguments[1]: ObjectExpression[283,340]
        properties[0]: Property[287,312] kind="init"
          key: Identifier[287,306] name="indexOptionDefaults"
          value: Literal[308,312] value=true raw="true"
        properties[1]: Property[316,320] kind="init"
          key: Identifier[316,317] name="w"
          value: Literal[319,320] value=2 raw="2"
        properties[2]: Property[324,338] kind="init"
          key: Identifier[324,332] name="wtimeout"
          value: Literal[334,338] value=1000 raw="1000"
      arguments[2]: FunctionExpression[342,485]
        params: Identifier[351,354] name="err"
        body: BlockStatement[356,485]
          body[0]: ExpressionStatement[360,382]
            expression: CallExpression[360,381]
              callee: MemberExpression[360,370]
                object: Identifier[360,364] name="test"
                property: Identifier[365,370] name="equal"
              arguments[0]: Literal[371,375] raw="null"
              arguments[1]: Identifier[377,380] name="err"
          body[1]: ExpressionStatement[385,454]
            expression: CallExpression[385,453]
              callee: MemberExpression[385,399]
                object: Identifier[385,389] name="test"
                property: Identifier[390,399] name="deepEqual"
              arguments[0]: ObjectExpression[400,424]
                properties[0]: Property[402,406] kind="init"
                  key: Identifier[402,403] name="w"
                  value: Literal[405,406] value=2 raw="2"
                properties[1]: Property[408,422] kind="init"
                  key: Identifier[408,416] name="wtimeout"
                  value: Literal[418,422] value=1000 raw="1000"
              arguments[1]: MemberExpression[426,452]
                object: Identifier[426,439] name="commandResult"
                property: Identifier[440,452] name="writeConcern"
          body[2]: ExpressionStatement[458,473]
            expression: CallExpression[458,472]
              callee: MemberExpression[458,470]
                object: Identifier[458,464] name="client"
                property: Identifier[465,470] name="close"
          body[3]: ExpressionStatement[476,483]
            expression: CallExpression[476,482]
              callee: Identifier[476,480] name="done"
```

## prints {"mode":"beautify"}: code

```
beep.boop().baz(
  "foo",
  {
    some: {
      thing: {
        nested: true,
      },
    },
  },
  { another: { thing: true } },
  () => {}
);
db.collection("indexOptionDefault").createIndex(
  { a: 1 },
  {
    indexOptionDefaults: true,
    w: 2,
    wtimeout: 1e3,
  },
  function (err) {
    test.equal(null, err);
    test.deepEqual({ w: 2, wtimeout: 1e3 }, commandResult.writeConcern);

    client.close();
    done();
  }
);
```

## prints {"mode":"minify"}: code

```
beep.boop().baz("foo",{some:{thing:{nested:true}}},{another:{thing:true}},()=>{});db.collection("indexOptionDefault").createIndex({a:1},{indexOptionDefaults:true,w:2,wtimeout:1e3},function(err){test.equal(null,err);test.deepEqual({w:2,wtimeout:1e3},commandResult.writeConcern);client.close();done()});
```

## prints {"mode":"copy"}: code

```
//https://github.com/prettier/prettier/issues/3002
beep.boop().baz("foo",
{
  some: {
    thing: {
      nested: true
    }
  }
},
{ another: { thing: true } },
() => {});


//https://github.com/prettier/prettier/issues/2984
db.collection('indexOptionDefault').createIndex({ a: 1 }, {
  indexOptionDefaults: true,
  w: 2,
  wtimeout: 1000
}, function(err) {
  test.equal(null, err);
  test.deepEqual({ w: 2, wtimeout: 1000 }, commandResult.writeConcern);

  client.close();
  done();
});
```
