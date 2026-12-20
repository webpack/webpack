## tokenizes: tokens

```
const[0,5] name[6,26] =[27,28] ([29,30] name[30,33] ([33,34] this[37,41] .[41,42] name[42,47] ,[47,48] name[51,56] =>[57,59] name[60,65] .[65,66] name[66,86] )[87,88] ||[89,91] [[92,93] ][93,94] )[95,96] .[96,97] name[97,100] ([100,101] name[101,105] =>[106,108] name[109,113] .[113,114] name[114,118] )[118,119] ;[119,120] ([122,123] name[123,147] ||[148,150] name[151,152] )[152,153] .[153,154] name[154,157] ([157,158] name[158,165] =>[166,168] name[171,183] .[183,184] name[184,208] ([208,209] )[209,210] )[210,211] ;[211,212] ([214,215] name[215,239] ||[240,242] name[243,244] )[244,245] .[245,246] name[246,249] ([249,250] name[250,257] =>[258,260] name[263,275] .[275,276] name[276,300] ([300,301] )[301,302] )[302,303] .[303,304] name[304,310] ([310,311] name[311,314] =>[315,317] !/~[318,319] !/~[319,320] name[320,323] )[323,324] ;[324,325] ([327,328] name[328,352] ||[353,355] name[356,387] ||[388,390] name[391,412] )[412,413] .[413,414] name[414,417] ([417,418] name[418,425] =>[426,428] name[431,443] .[443,444] name[444,468] ([468,469] )[469,470] )[470,471] ;[471,472] ([474,475] name[475,499] ||[500,502] name[503,534] ||[535,537] name[538,559] )[559,560] .[560,561] name[561,564] ([564,565] name[565,572] =>[573,575] name[578,590] .[590,591] name[591,615] ([615,616] )[616,617] )[617,618] .[618,619] name[619,625] ([625,626] name[626,629] =>[630,632] !/~[633,634] !/~[634,635] name[635,638] )[638,639] ;[639,640] end=641
```

## parses: tree

```
Program[0,641] sourceType="module"
  body[0]: VariableDeclaration[0,120] kind="const"
    declarations: VariableDeclarator[6,119]
      id: Identifier[6,26] name="someLongVariableName"
      init: CallExpression[29,119]
        callee: MemberExpression[29,100]
          object: LogicalExpression[30,94] operator="||"
            left: CallExpression[30,88]
              callee: Identifier[30,33] name="idx"
              arguments[0]: MemberExpression[37,47]
                object: ThisExpression[37,41]
                property: Identifier[42,47] name="props"
              arguments[1]: ArrowFunctionExpression[51,86] expression
                params: Identifier[51,56] name="props"
                body: MemberExpression[60,86]
                  object: Identifier[60,65] name="props"
                  property: Identifier[66,86] name="someLongPropertyName"
            right: ArrayExpression[92,94]
          property: Identifier[97,100] name="map"
        arguments: ArrowFunctionExpression[101,118] expression
          params: Identifier[101,105] name="edge"
          body: MemberExpression[109,118]
            object: Identifier[109,113] name="edge"
            property: Identifier[114,118] name="node"
  body[1]: ExpressionStatement[122,212]
    expression: CallExpression[122,211]
      callee: MemberExpression[122,157]
        object: LogicalExpression[123,152] operator="||"
          left: Identifier[123,147] name="veryLongVeryLongVeryLong"
          right: Identifier[151,152] name="e"
        property: Identifier[154,157] name="map"
      arguments: ArrowFunctionExpression[158,210] expression
        params: Identifier[158,165] name="tickets"
        body: CallExpression[171,210]
          callee: MemberExpression[171,208]
            object: Identifier[171,183] name="TicketRecord"
            property: Identifier[184,208] name="createFromSomeLongString"
  body[2]: ExpressionStatement[214,325]
    expression: CallExpression[214,324]
      callee: MemberExpression[214,310]
        object: CallExpression[214,303]
          callee: MemberExpression[214,249]
            object: LogicalExpression[215,244] operator="||"
              left: Identifier[215,239] name="veryLongVeryLongVeryLong"
              right: Identifier[243,244] name="e"
            property: Identifier[246,249] name="map"
          arguments: ArrowFunctionExpression[250,302] expression
            params: Identifier[250,257] name="tickets"
            body: CallExpression[263,302]
              callee: MemberExpression[263,300]
                object: Identifier[263,275] name="TicketRecord"
                property: Identifier[276,300] name="createFromSomeLongString"
        property: Identifier[304,310] name="filter"
      arguments: ArrowFunctionExpression[311,323] expression
        params: Identifier[311,314] name="obj"
        body: UnaryExpression[318,323] prefix operator="!"
          argument: UnaryExpression[319,323] prefix operator="!"
            argument: Identifier[320,323] name="obj"
  body[3]: ExpressionStatement[327,472]
    expression: CallExpression[327,471]
      callee: MemberExpression[327,417]
        object: LogicalExpression[328,412] operator="||"
          left: LogicalExpression[328,387] operator="||"
            left: Identifier[328,352] name="veryLongVeryLongVeryLong"
            right: Identifier[356,387] name="anotherVeryLongVeryLongVeryLong"
          right: Identifier[391,412] name="veryVeryVeryLongError"
        property: Identifier[414,417] name="map"
      arguments: ArrowFunctionExpression[418,470] expression
        params: Identifier[418,425] name="tickets"
        body: CallExpression[431,470]
          callee: MemberExpression[431,468]
            object: Identifier[431,443] name="TicketRecord"
            property: Identifier[444,468] name="createFromSomeLongString"
  body[4]: ExpressionStatement[474,640]
    expression: CallExpression[474,639]
      callee: MemberExpression[474,625]
        object: CallExpression[474,618]
          callee: MemberExpression[474,564]
            object: LogicalExpression[475,559] operator="||"
              left: LogicalExpression[475,534] operator="||"
                left: Identifier[475,499] name="veryLongVeryLongVeryLong"
                right: Identifier[503,534] name="anotherVeryLongVeryLongVeryLong"
              right: Identifier[538,559] name="veryVeryVeryLongError"
            property: Identifier[561,564] name="map"
          arguments: ArrowFunctionExpression[565,617] expression
            params: Identifier[565,572] name="tickets"
            body: CallExpression[578,617]
              callee: MemberExpression[578,615]
                object: Identifier[578,590] name="TicketRecord"
                property: Identifier[591,615] name="createFromSomeLongString"
        property: Identifier[619,625] name="filter"
      arguments: ArrowFunctionExpression[626,638] expression
        params: Identifier[626,629] name="obj"
        body: UnaryExpression[633,638] prefix operator="!"
          argument: UnaryExpression[634,638] prefix operator="!"
            argument: Identifier[635,638] name="obj"
```

## prints {"mode":"beautify"}: code

```
const someLongVariableName =
  (idx(this.props, (props) => props.someLongPropertyName) || []).map(
    (edge) => edge.node
  );

(veryLongVeryLongVeryLong || e).map(
  (tickets) => TicketRecord.createFromSomeLongString()
);

(veryLongVeryLongVeryLong || e).map(
  (tickets) => TicketRecord.createFromSomeLongString()
)
  .filter((obj) => !!obj);

(
    veryLongVeryLongVeryLong ||
    anotherVeryLongVeryLongVeryLong || veryVeryVeryLongError
  ).map((tickets) => TicketRecord.createFromSomeLongString());

(
    veryLongVeryLongVeryLong ||
    anotherVeryLongVeryLongVeryLong || veryVeryVeryLongError
  ).map((tickets) => TicketRecord.createFromSomeLongString())
  .filter((obj) => !!obj);
```

## prints {"mode":"minify"}: code

```
const someLongVariableName=(idx(this.props,props=>props.someLongPropertyName)||[]).map(edge=>edge.node);(veryLongVeryLongVeryLong||e).map(tickets=>TicketRecord.createFromSomeLongString());(veryLongVeryLongVeryLong||e).map(tickets=>TicketRecord.createFromSomeLongString()).filter(obj=>!!obj);(veryLongVeryLongVeryLong||anotherVeryLongVeryLongVeryLong||veryVeryVeryLongError).map(tickets=>TicketRecord.createFromSomeLongString());(veryLongVeryLongVeryLong||anotherVeryLongVeryLongVeryLong||veryVeryVeryLongError).map(tickets=>TicketRecord.createFromSomeLongString()).filter(obj=>!!obj);
```

## prints {"mode":"copy"}: code

```
const someLongVariableName = (idx(
  this.props,
  props => props.someLongPropertyName
) || []
).map(edge => edge.node);

(veryLongVeryLongVeryLong || e).map(tickets =>
  TicketRecord.createFromSomeLongString());

(veryLongVeryLongVeryLong || e).map(tickets =>
  TicketRecord.createFromSomeLongString()).filter(obj => !!obj);

(veryLongVeryLongVeryLong || anotherVeryLongVeryLongVeryLong || veryVeryVeryLongError).map(tickets =>
  TicketRecord.createFromSomeLongString());

(veryLongVeryLongVeryLong || anotherVeryLongVeryLongVeryLong || veryVeryVeryLongError).map(tickets =>
  TicketRecord.createFromSomeLongString()).filter(obj => !!obj);

```
