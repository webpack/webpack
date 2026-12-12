## tokenizes: tokens

```
function[0,8] name[9,38] ([38,39] {[39,40] name[43,51] =[52,53] true[54,58] ,[58,59] name[62,78] =[79,80] ([81,82] )[82,83] =>[84,86] null[87,91] ,[91,92] name[95,103] =[104,105] ([106,107] )[107,108] =>[109,111] null[112,116] ,[116,117] name[120,139] =[140,141] ([142,143] )[143,144] =>[145,147] null[148,152] ,[152,153] name[156,164] =[165,166] ([167,168] )[168,169] =>[170,172] null[173,177] ,[177,178] name[181,194] =[195,196] null[197,201] ,[201,202] name[205,210] =[211,212] string[213,215|214,214]="" ,[215,216] name[219,224] =[225,226] [[227,228] ][228,229] ,[229,230] }[231,232] =[233,234] {[235,236] }[236,237] )[237,238] {[239,240] }[241,242] function[244,252] name[253,282] ([282,283] [[283,284] name[287,295] =[296,297] true[298,302] ,[302,303] name[306,322] =[323,324] ([325,326] )[326,327] =>[328,330] null[331,335] ,[335,336] name[339,347] =[348,349] ([350,351] )[351,352] =>[353,355] null[356,360] ,[360,361] name[364,383] =[384,385] ([386,387] )[387,388] =>[389,391] null[392,396] ,[396,397] name[400,408] =[409,410] ([411,412] )[412,413] =>[414,416] null[417,421] ,[421,422] name[425,438] =[439,440] null[441,445] ,[445,446] name[449,454] =[455,456] string[457,459|458,458]="" ,[459,460] name[463,468] =[469,470] [[471,472] ][472,473] ,[473,474] ][475,476] =[477,478] [[479,480] ][480,481] )[481,482] {[483,484] }[485,486] end=487
```

## parses: tree

```
Program[0,487] sourceType="module"
  body[0]: FunctionDeclaration[0,242]
    id: Identifier[9,38] name="StatelessFunctionalComponent1"
    params: AssignmentPattern[39,237]
      left: ObjectPattern[39,232]
        properties[0]: Property[43,58] shorthand kind="init"
          key: Identifier[43,51] name="isActive"
          value: AssignmentPattern[43,58]
            left: Identifier[43,51] name="isActive"
            right: Literal[54,58] value=true raw="true"
        properties[1]: Property[62,91] shorthand kind="init"
          key: Identifier[62,78] name="onFiltersUpdated"
          value: AssignmentPattern[62,91]
            left: Identifier[62,78] name="onFiltersUpdated"
            right: ArrowFunctionExpression[81,91] expression
              body: Literal[87,91] raw="null"
        properties[2]: Property[95,116] shorthand kind="init"
          key: Identifier[95,103] name="onSelect"
          value: AssignmentPattern[95,116]
            left: Identifier[95,103] name="onSelect"
            right: ArrowFunctionExpression[106,116] expression
              body: Literal[112,116] raw="null"
        properties[3]: Property[120,152] shorthand kind="init"
          key: Identifier[120,139] name="onSubmitAndDeselect"
          value: AssignmentPattern[120,152]
            left: Identifier[120,139] name="onSubmitAndDeselect"
            right: ArrowFunctionExpression[142,152] expression
              body: Literal[148,152] raw="null"
        properties[4]: Property[156,177] shorthand kind="init"
          key: Identifier[156,164] name="onCancel"
          value: AssignmentPattern[156,177]
            left: Identifier[156,164] name="onCancel"
            right: ArrowFunctionExpression[167,177] expression
              body: Literal[173,177] raw="null"
        properties[5]: Property[181,201] shorthand kind="init"
          key: Identifier[181,194] name="searchFilters"
          value: AssignmentPattern[181,201]
            left: Identifier[181,194] name="searchFilters"
            right: Literal[197,201] raw="null"
        properties[6]: Property[205,215] shorthand kind="init"
          key: Identifier[205,210] name="title"
          value: AssignmentPattern[205,215]
            left: Identifier[205,210] name="title"
            right: Literal[213,215] raw="''"
        properties[7]: Property[219,229] shorthand kind="init"
          key: Identifier[219,224] name="items"
          value: AssignmentPattern[219,229]
            left: Identifier[219,224] name="items"
            right: ArrayExpression[227,229]
      right: ObjectExpression[235,237]
    body: BlockStatement[239,242]
  body[1]: FunctionDeclaration[244,486]
    id: Identifier[253,282] name="StatelessFunctionalComponent3"
    params: AssignmentPattern[283,481]
      left: ArrayPattern[283,476]
        elements[0]: AssignmentPattern[287,302]
          left: Identifier[287,295] name="isActive"
          right: Literal[298,302] value=true raw="true"
        elements[1]: AssignmentPattern[306,335]
          left: Identifier[306,322] name="onFiltersUpdated"
          right: ArrowFunctionExpression[325,335] expression
            body: Literal[331,335] raw="null"
        elements[2]: AssignmentPattern[339,360]
          left: Identifier[339,347] name="onSelect"
          right: ArrowFunctionExpression[350,360] expression
            body: Literal[356,360] raw="null"
        elements[3]: AssignmentPattern[364,396]
          left: Identifier[364,383] name="onSubmitAndDeselect"
          right: ArrowFunctionExpression[386,396] expression
            body: Literal[392,396] raw="null"
        elements[4]: AssignmentPattern[400,421]
          left: Identifier[400,408] name="onCancel"
          right: ArrowFunctionExpression[411,421] expression
            body: Literal[417,421] raw="null"
        elements[5]: AssignmentPattern[425,445]
          left: Identifier[425,438] name="searchFilters"
          right: Literal[441,445] raw="null"
        elements[6]: AssignmentPattern[449,459]
          left: Identifier[449,454] name="title"
          right: Literal[457,459] raw="''"
        elements[7]: AssignmentPattern[463,473]
          left: Identifier[463,468] name="items"
          right: ArrayExpression[471,473]
      right: ArrayExpression[479,481]
    body: BlockStatement[483,486]
```

## prints {"mode":"beautify"}: code

```
function StatelessFunctionalComponent1(
  {
    isActive = true,
    onFiltersUpdated = () => null,
    onSelect = () => null,
    onSubmitAndDeselect = () => null,
    onCancel = () => null,
    searchFilters = null,
    title = "",
    items = []
  } =
    {}
) {}
function StatelessFunctionalComponent3(
  [
    isActive = true,
    onFiltersUpdated = () => null,
    onSelect = () => null,
    onSubmitAndDeselect = () => null,
    onCancel = () => null,
    searchFilters = null,
    title = "",
    items = []
  ] =
    []
) {}
```

## prints {"mode":"minify"}: code

```
function StatelessFunctionalComponent1({isActive=true,onFiltersUpdated=()=>null,onSelect=()=>null,onSubmitAndDeselect=()=>null,onCancel=()=>null,searchFilters=null,title="",items=[]}={}){}function StatelessFunctionalComponent3([isActive=true,onFiltersUpdated=()=>null,onSelect=()=>null,onSubmitAndDeselect=()=>null,onCancel=()=>null,searchFilters=null,title="",items=[]]=[]){}
```

## prints {"mode":"copy"}: code

```
function StatelessFunctionalComponent1({
  isActive = true,
  onFiltersUpdated = () => null,
  onSelect = () => null,
  onSubmitAndDeselect = () => null,
  onCancel = () => null,
  searchFilters = null,
  title = '',
  items = [],
} = {}) {
}

function StatelessFunctionalComponent3([
  isActive = true,
  onFiltersUpdated = () => null,
  onSelect = () => null,
  onSubmitAndDeselect = () => null,
  onCancel = () => null,
  searchFilters = null,
  title = '',
  items = [],
] = []) {
}

```
