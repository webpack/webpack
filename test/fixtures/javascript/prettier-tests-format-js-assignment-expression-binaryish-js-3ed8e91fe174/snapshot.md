## tokenizes: tokens

```
const[0,5] name[6,30] =[31,32] ([33,34] name[34,45] &&[46,48] name[51,77] )[77,78] ||[79,81] ([84,85] name[85,92] &&[93,95] !/~[96,97] name[97,104] &&[105,107] name[108,131] )[131,132] ||[133,135] name[138,154] ;[154,155] name[157,181] =[182,183] ([184,185] name[185,192] &&[193,195] !/~[198,199] name[199,206] &&[207,209] name[212,235] )[235,236] ||[237,239] name[242,258] ;[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: VariableDeclaration[0,155] kind="const"
    declarations: VariableDeclarator[6,154]
      id: Identifier[6,30] name="computedDescriptionLines"
      init: LogicalExpression[33,154] operator="||"
        left: LogicalExpression[33,132] operator="||"
          left: LogicalExpression[34,77] operator="&&"
            left: Identifier[34,45] name="showConfirm"
            right: Identifier[51,77] name="descriptionLinesConfirming"
          right: LogicalExpression[85,131] operator="&&"
            left: LogicalExpression[85,104] operator="&&"
              left: Identifier[85,92] name="focused"
              right: UnaryExpression[96,104] prefix operator="!"
                argument: Identifier[97,104] name="loading"
            right: Identifier[108,131] name="descriptionLinesFocused"
        right: Identifier[138,154] name="descriptionLines"
  body[1]: ExpressionStatement[157,259]
    expression: AssignmentExpression[157,258] operator="="
      left: Identifier[157,181] name="computedDescriptionLines"
      right: LogicalExpression[184,258] operator="||"
        left: LogicalExpression[185,235] operator="&&"
          left: LogicalExpression[185,206] operator="&&"
            left: Identifier[185,192] name="focused"
            right: UnaryExpression[198,206] prefix operator="!"
              argument: Identifier[199,206] name="loading"
          right: Identifier[212,235] name="descriptionLinesFocused"
        right: Identifier[242,258] name="descriptionLines"
```

## prints {"mode":"beautify"}: code

```
const computedDescriptionLines =
  showConfirm && descriptionLinesConfirming ||
  focused && !loading && descriptionLinesFocused ||
  descriptionLines;

computedDescriptionLines =
  focused && !loading && descriptionLinesFocused || descriptionLines;
```

## prints {"mode":"minify"}: code

```
const computedDescriptionLines=showConfirm&&descriptionLinesConfirming||focused&&!loading&&descriptionLinesFocused||descriptionLines;computedDescriptionLines=focused&&!loading&&descriptionLinesFocused||descriptionLines;
```

## prints {"mode":"copy"}: code

```
const computedDescriptionLines = (showConfirm &&
  descriptionLinesConfirming) ||
  (focused && !loading && descriptionLinesFocused) ||
  descriptionLines;

computedDescriptionLines = (focused &&
  !loading &&
  descriptionLinesFocused) ||
  descriptionLines;

```
