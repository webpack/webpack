## tokenizes: tokens

```
const[0,5] name[6,16] =[17,18] name[19,23] ([23,24] name[27,30] ,[30,31] name[34,37] ([37,38] ([38,39] [[39,40] name[41,44] ,[44,45] name[46,50] ][51,52] )[52,53] =>[54,56] ([57,58] {[58,59] name[64,70] :[70,71] name[72,75] .[75,76] name[76,82] .[82,83] name[83,91] ([91,92] )[92,93] ,[93,94] ...[99,102] name[102,124] ([124,125] name[125,128] .[128,129] name[129,140] ,[140,141] name[142,146] )[146,147] }[150,151] )[151,152] )[152,153] ,[153,154] name[157,164] ([164,165] name[165,169] ([169,170] string[170,178|171,177]="nodeId" )[178,179] )[179,180] ,[180,181] name[184,187] ([187,188] name[188,196] )[196,197] ,[197,198] name[201,207] )[208,209] ;[209,210] export[212,218] const[219,224] name[225,232] =[233,234] name[235,236] =>[237,239] ([240,241] {[241,242] ...[245,248] name[248,249] ,[249,250] name[253,254] :[254,255] string[256,300|257,299]="very, very, very long very, very long text" }[301,302] )[302,303] ;[303,304] export[306,312] const[313,318] name[319,322] =[323,324] name[325,326] =>[327,329] {[330,331] name[334,341] .[341,342] name[342,345] ([345,346] string[346,390|347,389]="very, very, very long very, very long text" )[390,391] }[392,393] ;[393,394] end=395
```

## parses: tree

```
Program[0,395] sourceType="module"
  body[0]: VariableDeclaration[0,210] kind="const"
    declarations: VariableDeclarator[6,209]
      id: Identifier[6,16] name="formatData"
      init: CallExpression[19,209]
        callee: Identifier[19,23] name="pipe"
        arguments[0]: Identifier[27,30] name="zip"
        arguments[1]: CallExpression[34,153]
          callee: Identifier[34,37] name="map"
          arguments: ArrowFunctionExpression[38,152] expression
            params: ArrayPattern[39,52]
              elements[0]: Identifier[41,44] name="ref"
              elements[1]: Identifier[46,50] name="data"
            body: ObjectExpression[58,151]
              properties[0]: Property[64,93] kind="init"
                key: Identifier[64,70] name="nodeId"
                value: CallExpression[72,93]
                  callee: MemberExpression[72,91]
                    object: MemberExpression[72,82]
                      object: Identifier[72,75] name="ref"
                      property: Identifier[76,82] name="nodeId"
                    property: Identifier[83,91] name="toString"
              properties[1]: SpreadElement[99,147]
                argument: CallExpression[102,147]
                  callee: Identifier[102,124] name="attributeFromDataValue"
                  arguments[0]: MemberExpression[125,140]
                    object: Identifier[125,128] name="ref"
                    property: Identifier[129,140] name="attributeId"
                  arguments[1]: Identifier[142,146] name="data"
        arguments[2]: CallExpression[157,180]
          callee: Identifier[157,164] name="groupBy"
          arguments: CallExpression[165,179]
            callee: Identifier[165,169] name="prop"
            arguments: Literal[170,178] value="nodeId" raw="'nodeId'"
        arguments[3]: CallExpression[184,197]
          callee: Identifier[184,187] name="map"
          arguments: Identifier[188,196] name="mergeAll"
        arguments[4]: Identifier[201,207] name="values"
  body[1]: ExportNamedDeclaration[212,304]
    declaration: VariableDeclaration[219,304] kind="const"
      declarations: VariableDeclarator[225,303]
        id: Identifier[225,232] name="setProp"
        init: ArrowFunctionExpression[235,303] expression
          params: Identifier[235,236] name="y"
          body: ObjectExpression[241,302]
            properties[0]: SpreadElement[245,249]
              argument: Identifier[248,249] name="y"
            properties[1]: Property[253,300] kind="init"
              key: Identifier[253,254] name="a"
              value: Literal[256,300] value="very, very, very long very, very long text" raw="'very, very, very long very, very long text'"
  body[2]: ExportNamedDeclaration[306,394]
    declaration: VariableDeclaration[313,394] kind="const"
      declarations: VariableDeclarator[319,393]
        id: Identifier[319,322] name="log"
        init: ArrowFunctionExpression[325,393]
          params: Identifier[325,326] name="y"
          body: BlockStatement[330,393]
            body: ExpressionStatement[334,391]
              expression: CallExpression[334,391]
                callee: MemberExpression[334,345]
                  object: Identifier[334,341] name="console"
                  property: Identifier[342,345] name="log"
                arguments: Literal[346,390] value="very, very, very long very, very long text" raw="'very, very, very long very, very long text'"
```

## prints {"mode":"beautify"}: code

```
const formatData =
  pipe(
    zip,
    map(
      ([ref, data]) => (
        {
          nodeId: ref.nodeId.toString(),
          ...attributeFromDataValue(ref.attributeId, data),
        }
      )
    ),
    groupBy(prop("nodeId")),
    map(mergeAll),
    values
  );

export const setProp = (y) => (
  {
    ...y,
    a: "very, very, very long very, very long text",
  }
);

export const log = (y) => {
  console.log("very, very, very long very, very long text");
};
```

## prints {"mode":"minify"}: code

```
const formatData=pipe(zip,map(([ref,data])=>({nodeId:ref.nodeId.toString(),...attributeFromDataValue(ref.attributeId,data)})),groupBy(prop("nodeId")),map(mergeAll),values);export const setProp=y=>({...y,a:"very, very, very long very, very long text"});export const log=y=>{console.log("very, very, very long very, very long text")};
```

## prints {"mode":"copy"}: code

```
const formatData = pipe(
  zip,
  map(([ ref, data ]) => ({
    nodeId: ref.nodeId.toString(),
    ...attributeFromDataValue(ref.attributeId, data)
  })),
  groupBy(prop('nodeId')),
  map(mergeAll),
  values
);

export const setProp = y => ({
  ...y,
  a: 'very, very, very long very, very long text'
});

export const log = y => {
  console.log('very, very, very long very, very long text')
};

```
