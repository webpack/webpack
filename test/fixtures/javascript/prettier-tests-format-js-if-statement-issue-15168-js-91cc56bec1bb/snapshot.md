## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,19] name[20,22] name[23,41] )[41,42] {[43,44] if[46,48] ([49,50] !/~[50,51] name[51,59] .[59,60] name[60,70] .[70,71] name[71,80] )[80,81] {[82,83] if[86,88] ([89,90] name[90,98] .[98,99] name[99,124] ([124,125] name[125,139] )[139,140] )[140,141] continue[142,150] ;[150,151] comment[152,205|154,205|152,154]// else[208,212] if[213,215] ([216,217] name[217,229] ==/!=/===/!==[230,233] name[234,242] .[242,243] name[243,255] &&[256,258] name[259,267] .[267,268] name[268,293] ([293,294] name[294,306] )[306,307] )[307,308] continue[309,317] ;[317,318] comment[319,418|321,418|319,321]// else[421,425] {[426,427] comment[428,522|430,522|428,430]// name[526,533] .[533,534] name[534,538] ([538,539] string[539,629|540,628]="deleteSelectedTextAndJoinRemainingNodes(): cannot delete because of must-keep division: " +/-[630,631] name[632,640] .[640,641] name[641,651] .[651,652] name[652,656] )[656,657] ;[657,658] }[661,662] }[664,665] }[666,667] end=668
```

## parses: tree

```
Program[0,668] sourceType="module"
  body: ForOfStatement[0,667]
    left: VariableDeclaration[5,19] kind="const"
      declarations: VariableDeclarator[11,19]
        id: Identifier[11,19] name="division"
    right: Identifier[23,41] name="collidingDivisions"
    body: BlockStatement[43,667]
      body: IfStatement[46,665]
        test: UnaryExpression[50,80] prefix operator="!"
          argument: MemberExpression[51,80]
            object: MemberExpression[51,70]
              object: Identifier[51,59] name="division"
              property: Identifier[60,70] name="properties"
            property: Identifier[71,80] name="canRemove"
        consequent: BlockStatement[82,665]
          body: IfStatement[86,662]
            test: CallExpression[90,140]
              callee: MemberExpression[90,124]
                object: Identifier[90,98] name="division"
                property: Identifier[99,124] name="canContainSingleParagraph"
              arguments: Identifier[125,139] name="startParagraph"
            consequent: ContinueStatement[142,151]
            alternate: IfStatement[213,662]
              test: LogicalExpression[217,307] operator="&&"
                left: BinaryExpression[217,255] operator="!=="
                  left: Identifier[217,229] name="endParagraph"
                  right: MemberExpression[234,255]
                    object: Identifier[234,242] name="division"
                    property: Identifier[243,255] name="endParagraph"
                right: CallExpression[259,307]
                  callee: MemberExpression[259,293]
                    object: Identifier[259,267] name="division"
                    property: Identifier[268,293] name="canContainSingleParagraph"
                  arguments: Identifier[294,306] name="endParagraph"
              consequent: ContinueStatement[309,318]
              alternate: BlockStatement[426,662]
                body: ExpressionStatement[526,658]
                  expression: CallExpression[526,657]
                    callee: MemberExpression[526,538]
                      object: Identifier[526,533] name="console"
                      property: Identifier[534,538] name="warn"
                    arguments: BinaryExpression[539,656] operator="+"
                      left: Literal[539,629] value="deleteSelectedTextAndJoinRemainingNodes(): cannot delete because of must-keep division: " raw="'deleteSelectedTextAndJoinRemainingNodes(): cannot delete because of must-keep division: '"
                      right: MemberExpression[632,656]
                        object: MemberExpression[632,651]
                          object: Identifier[632,640] name="division"
                          property: Identifier[641,651] name="properties"
                        property: Identifier[652,656] name="name"
```

## prints {"mode":"beautify"}: code

```
for (const division of collidingDivisions) {
  if (!division.properties.canRemove) {
    if (division.canContainSingleParagraph(startParagraph)) continue; else if (
      endParagraph !== division.endParagraph &&
        division.canContainSingleParagraph(endParagraph)
    ) continue; else {
      console.warn(
        "deleteSelectedTextAndJoinRemainingNodes(): cannot delete because of must-keep division: " +
          division.properties.name
      );
    }
  }
}
```

## prints {"mode":"minify"}: code

```
for(const division of collidingDivisions){if(!division.properties.canRemove){if(division.canContainSingleParagraph(startParagraph))continue;else if(endParagraph!==division.endParagraph&&division.canContainSingleParagraph(endParagraph))continue;else{console.warn("deleteSelectedTextAndJoinRemainingNodes(): cannot delete because of must-keep division: "+division.properties.name)}}}
```

## prints {"mode":"copy"}: code

```
for (const division of collidingDivisions) {
	if (!division.properties.canRemove) {
		if (division.canContainSingleParagraph(startParagraph)) continue; // selection starting in r/o div: always OK to delete
		else if (endParagraph !== division.endParagraph && division.canContainSingleParagraph(endParagraph)) continue; // selection ending in r/o div: OK to delete IF it is NOT last paragraph (which would get absorbed)
		else { // selection over whole r/o div OR ending in last paragraph (which would get absorbed) -> FAIL
			console.warn('deleteSelectedTextAndJoinRemainingNodes(): cannot delete because of must-keep division: ' + division.properties.name);
		}
	}
}

```
