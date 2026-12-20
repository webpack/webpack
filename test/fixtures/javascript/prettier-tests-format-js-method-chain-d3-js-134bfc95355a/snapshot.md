## tokenizes: tokens

```
name[0,2] .[2,3] name[3,9] ([9,10] string[10,16|11,15]="body" )[16,17] .[20,21] name[21,27] ([27,28] string[28,36|29,35]="circle" )[36,37] .[40,41] name[41,43] ([43,44] {[44,45] name[46,51] :[51,52] num[53,55] ,[55,56] name[57,61] :[61,62] string[63,69|64,68]="#f0f" }[70,71] )[71,72] .[75,76] name[76,78] ([78,79] {[79,80] name[81,91] :[91,92] num[93,96] }[97,98] )[98,99] const[101,106] name[107,114] =[115,116] name[117,119] .[119,120] name[120,131] ([131,132] )[132,133] .[136,137] name[137,143] ([143,144] [[144,145] num[145,149] ,[149,150] num[151,155] ][155,156] )[156,157] .[160,161] name[161,166] ([166,167] [[167,168] num[168,169] ,[169,170] name[171,176] ][176,177] )[177,178] name[180,183] .[183,184] name[184,186] .[186,187] name[187,193] ([193,194] string[194,200|195,199]="body" )[200,201] .[204,205] name[205,211] ([211,212] string[212,220|213,219]="circle" )[220,221] .[224,225] name[225,227] ([227,228] {[228,229] name[230,235] :[235,236] num[237,239] ,[239,240] name[241,245] :[245,246] string[247,253|248,252]="#f0f" }[254,255] )[255,256] .[259,260] name[260,262] ([262,263] {[263,264] name[265,275] :[275,276] num[277,280] }[281,282] )[282,283] name[285,288] .[288,289] name[289,291] .[291,292] name[292,303] ([303,304] )[304,305] .[308,309] name[309,315] ([315,316] [[316,317] num[317,321] ,[321,322] num[323,327] ][327,328] )[328,329] .[332,333] name[333,338] ([338,339] [[339,340] num[340,341] ,[341,342] name[343,348] ][348,349] )[349,350] end=351
```

## parses: tree

```
Program[0,351] sourceType="module"
  body[0]: ExpressionStatement[0,99]
    expression: CallExpression[0,99]
      callee: MemberExpression[0,78]
        object: CallExpression[0,72]
          callee: MemberExpression[0,43]
            object: CallExpression[0,37]
              callee: MemberExpression[0,27]
                object: CallExpression[0,17]
                  callee: MemberExpression[0,9]
                    object: Identifier[0,2] name="d3"
                    property: Identifier[3,9] name="select"
                  arguments: Literal[10,16] value="body" raw="'body'"
                property: Identifier[21,27] name="append"
              arguments: Literal[28,36] value="circle" raw="'circle'"
            property: Identifier[41,43] name="at"
          arguments: ObjectExpression[44,71]
            properties[0]: Property[46,55] kind="init"
              key: Identifier[46,51] name="width"
              value: Literal[53,55] value=30 raw="30"
            properties[1]: Property[57,69] kind="init"
              key: Identifier[57,61] name="fill"
              value: Literal[63,69] value="#f0f" raw="'#f0f'"
        property: Identifier[76,78] name="st"
      arguments: ObjectExpression[79,98]
        properties: Property[81,96] kind="init"
          key: Identifier[81,91] name="fontWeight"
          value: Literal[93,96] value=600 raw="600"
  body[1]: VariableDeclaration[101,178] kind="const"
    declarations: VariableDeclarator[107,178]
      id: Identifier[107,114] name="myScale"
      init: CallExpression[117,178]
        callee: MemberExpression[117,166]
          object: CallExpression[117,157]
            callee: MemberExpression[117,143]
              object: CallExpression[117,133]
                callee: MemberExpression[117,131]
                  object: Identifier[117,119] name="d3"
                  property: Identifier[120,131] name="scaleLinear"
              property: Identifier[137,143] name="domain"
            arguments: ArrayExpression[144,156]
              elements[0]: Literal[145,149] value=1950 raw="1950"
              elements[1]: Literal[151,155] value=1980 raw="1980"
          property: Identifier[161,166] name="range"
        arguments: ArrayExpression[167,177]
          elements[0]: Literal[168,169] value=0 raw="0"
          elements[1]: Identifier[171,176] name="width"
  body[2]: ExpressionStatement[180,283]
    expression: CallExpression[180,283]
      callee: MemberExpression[180,262]
        object: CallExpression[180,256]
          callee: MemberExpression[180,227]
            object: CallExpression[180,221]
              callee: MemberExpression[180,211]
                object: CallExpression[180,201]
                  callee: MemberExpression[180,193]
                    object: MemberExpression[180,186]
                      object: Identifier[180,183] name="not"
                      property: Identifier[184,186] name="d3"
                    property: Identifier[187,193] name="select"
                  arguments: Literal[194,200] value="body" raw="'body'"
                property: Identifier[205,211] name="append"
              arguments: Literal[212,220] value="circle" raw="'circle'"
            property: Identifier[225,227] name="at"
          arguments: ObjectExpression[228,255]
            properties[0]: Property[230,239] kind="init"
              key: Identifier[230,235] name="width"
              value: Literal[237,239] value=30 raw="30"
            properties[1]: Property[241,253] kind="init"
              key: Identifier[241,245] name="fill"
              value: Literal[247,253] value="#f0f" raw="'#f0f'"
        property: Identifier[260,262] name="st"
      arguments: ObjectExpression[263,282]
        properties: Property[265,280] kind="init"
          key: Identifier[265,275] name="fontWeight"
          value: Literal[277,280] value=600 raw="600"
  body[3]: ExpressionStatement[285,350]
    expression: CallExpression[285,350]
      callee: MemberExpression[285,338]
        object: CallExpression[285,329]
          callee: MemberExpression[285,315]
            object: CallExpression[285,305]
              callee: MemberExpression[285,303]
                object: MemberExpression[285,291]
                  object: Identifier[285,288] name="not"
                  property: Identifier[289,291] name="d3"
                property: Identifier[292,303] name="scaleLinear"
            property: Identifier[309,315] name="domain"
          arguments: ArrayExpression[316,328]
            elements[0]: Literal[317,321] value=1950 raw="1950"
            elements[1]: Literal[323,327] value=1980 raw="1980"
        property: Identifier[333,338] name="range"
      arguments: ArrayExpression[339,349]
        elements[0]: Literal[340,341] value=0 raw="0"
        elements[1]: Identifier[343,348] name="width"
```

## prints {"mode":"beautify"}: code

```
d3.select("body").append("circle").at({ width: 30, fill: "#f0f" }).st({
  fontWeight: 600,
});

const myScale = d3.scaleLinear().domain([1950, 1980]).range([0, width]);

not.d3.select("body").append("circle").at({ width: 30, fill: "#f0f" }).st({
  fontWeight: 600,
});

not.d3.scaleLinear().domain([1950, 1980]).range([0, width]);
```

## prints {"mode":"minify"}: code

```
d3.select("body").append("circle").at({width:30,fill:"#f0f"}).st({fontWeight:600});const myScale=d3.scaleLinear().domain([1950,1980]).range([0,width]);not.d3.select("body").append("circle").at({width:30,fill:"#f0f"}).st({fontWeight:600});not.d3.scaleLinear().domain([1950,1980]).range([0,width]);
```

## prints {"mode":"copy"}: code

```
d3.select('body')
  .append('circle')
  .at({ width: 30, fill: '#f0f' })
  .st({ fontWeight: 600 })

const myScale = d3.scaleLinear()
  .domain([1950, 1980])
  .range([0, width])

not.d3.select('body')
  .append('circle')
  .at({ width: 30, fill: '#f0f' })
  .st({ fontWeight: 600 })

not.d3.scaleLinear()
  .domain([1950, 1980])
  .range([0, width])

```
