## tokenizes: tokens

```
comment[0,60|2,60|0,2]// function[62,70] name[71,72] ([72,73] )[73,74] {[75,76] if[79,81] ([82,83] name[83,91] )[91,92] return[97,103] {[104,105] name[105,109] :[109,110] name[111,115] }[115,116] ;[116,117] else[120,124] return[129,135] {[136,137] name[137,141] :[141,142] name[143,147] .[147,148] name[148,157] ([157,158] num[158,159] ,[159,160] name[161,169] )[169,170] ,[170,171] name[172,177] :[177,178] name[179,183] .[183,184] name[184,193] ([193,194] name[194,202] +/-[203,204] num[205,206] )[206,207] }[207,208] ;[208,209] }[210,211] function[213,221] name[222,223] ([223,224] )[224,225] {[226,227] if[230,232] ([233,234] name[234,242] )[242,243] return[248,254] {[255,256] name[256,260] :[260,261] name[262,266] }[266,267] ;[267,268] else[271,275] return[280,286] {[287,288] name[295,299] :[299,300] name[301,305] .[305,306] name[306,315] ([315,316] num[316,317] ,[317,318] name[319,327] )[327,328] ,[328,329] name[336,341] :[341,342] name[343,347] .[347,348] name[348,357] ([357,358] name[358,366] +/-[367,368] num[369,370] )[370,371] }[376,377] ;[377,378] }[379,380] end=381
```

## parses: tree

```
Program[0,381] sourceType="script"
  body[0]: FunctionDeclaration[62,211]
    id: Identifier[71,72] name="f"
    body: BlockStatement[75,211]
      body: IfStatement[79,209]
        test: Identifier[83,91] name="position"
        consequent: ReturnStatement[97,117]
          argument: ObjectExpression[104,116]
            properties: Property[105,115] kind="init"
              key: Identifier[105,109] name="name"
              value: Identifier[111,115] name="pair"
        alternate: ReturnStatement[129,209]
          argument: ObjectExpression[136,208]
            properties[0]: Property[137,170] kind="init"
              key: Identifier[137,141] name="name"
              value: CallExpression[143,170]
                callee: MemberExpression[143,157]
                  object: Identifier[143,147] name="pair"
                  property: Identifier[148,157] name="substring"
                arguments[0]: Literal[158,159] value=0 raw="0"
                arguments[1]: Identifier[161,169] name="position"
            properties[1]: Property[172,207] kind="init"
              key: Identifier[172,177] name="value"
              value: CallExpression[179,207]
                callee: MemberExpression[179,193]
                  object: Identifier[179,183] name="pair"
                  property: Identifier[184,193] name="substring"
                arguments: BinaryExpression[194,206] operator="+"
                  left: Identifier[194,202] name="position"
                  right: Literal[205,206] value=1 raw="1"
  body[1]: FunctionDeclaration[213,380]
    id: Identifier[222,223] name="f"
    body: BlockStatement[226,380]
      body: IfStatement[230,378]
        test: Identifier[234,242] name="position"
        consequent: ReturnStatement[248,268]
          argument: ObjectExpression[255,267]
            properties: Property[256,266] kind="init"
              key: Identifier[256,260] name="name"
              value: Identifier[262,266] name="pair"
        alternate: ReturnStatement[280,378]
          argument: ObjectExpression[287,377]
            properties[0]: Property[295,328] kind="init"
              key: Identifier[295,299] name="name"
              value: CallExpression[301,328]
                callee: MemberExpression[301,315]
                  object: Identifier[301,305] name="pair"
                  property: Identifier[306,315] name="substring"
                arguments[0]: Literal[316,317] value=0 raw="0"
                arguments[1]: Identifier[319,327] name="position"
            properties[1]: Property[336,371] kind="init"
              key: Identifier[336,341] name="value"
              value: CallExpression[343,371]
                callee: MemberExpression[343,357]
                  object: Identifier[343,347] name="pair"
                  property: Identifier[348,357] name="substring"
                arguments: BinaryExpression[358,370] operator="+"
                  left: Identifier[358,366] name="position"
                  right: Literal[369,370] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'f' has already been declared (10:9)
```
