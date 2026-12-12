## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] name[16,25] &&[26,28] name[29,42] &&[43,45] name[46,53] &&[54,56] name[57,68] ;[68,69] const[70,75] name[76,82] =[83,84] name[85,92] .[92,93] name[93,104] ([104,105] )[105,106] .[106,107] name[107,118] ([118,119] )[119,120] .[120,121] name[121,131] ([131,132] )[132,133] .[133,134] name[134,143] ([143,144] )[144,145] ;[145,146] function[147,155] name[156,162] ([162,163] name[163,168] )[168,169] {[170,171] const[173,178] name[179,184] =[185,186] name[187,197] +/-[198,199] name[200,211] +/-[212,213] name[214,224] +/-[225,226] name[227,238] ;[238,239] name[241,244] name[245,253] ;[253,254] name[256,264] =[265,266] name[267,272] .[272,273] name[273,284] ||[285,287] name[288,293] .[293,294] name[294,306] ||[307,309] name[310,315] .[315,316] name[316,326] ;[326,327] return[329,335] name[336,346] +/-[347,348] name[349,360] +/-[361,362] name[363,373] ;[373,374] }[375,376] const[377,382] name[383,391] =[392,393] name[394,401] ?.[401,403] name[403,414] ([414,415] )[415,416] ?.[416,418] name[418,429] ([429,430] )[430,431] ?.[431,433] name[433,442] ([442,443] )[443,444] ;[444,445] const[446,451] name[452,460] =[461,462] name[463,470] .[470,471] name[471,482] ([482,483] )[483,484] [[484,485] name[485,491] ([491,492] string[492,502|493,501]="a.b && c" )[502,503] ][503,504] .[504,505] name[505,516] ([516,517] )[517,518] ;[518,519] const[520,525] name[526,533] =[534,535] string[536,597|537,596]="Keep this literal exactly: first && second + third.method()" ;[597,598] const[599,604] name[605,613] =[614,615] `[616,617] template[617,654] `[654,655] ;[655,656] end=657
```

## parses: tree

```
Program[0,657] sourceType="module"
  body[0]: VariableDeclaration[0,69] kind="const"
    declarations: VariableDeclarator[6,68]
      id: Identifier[6,13] name="allowed"
      init: LogicalExpression[16,68] operator="&&"
        left: LogicalExpression[16,53] operator="&&"
          left: LogicalExpression[16,42] operator="&&"
            left: Identifier[16,25] name="isEnabled"
            right: Identifier[29,42] name="hasPermission"
          right: Identifier[46,53] name="isReady"
        right: Identifier[57,68] name="hasCapacity"
  body[1]: VariableDeclaration[70,146] kind="const"
    declarations: VariableDeclarator[76,145]
      id: Identifier[76,82] name="result"
      init: CallExpression[85,145]
        callee: MemberExpression[85,143]
          object: CallExpression[85,133]
            callee: MemberExpression[85,131]
              object: CallExpression[85,120]
                callee: MemberExpression[85,118]
                  object: CallExpression[85,106]
                    callee: MemberExpression[85,104]
                      object: Identifier[85,92] name="service"
                      property: Identifier[93,104] name="loadRecords"
                  property: Identifier[107,118] name="filterValid"
              property: Identifier[121,131] name="sortByName"
          property: Identifier[134,143] name="takeFirst"
  body[2]: FunctionDeclaration[147,376]
    id: Identifier[156,162] name="report"
    params: Identifier[163,168] name="input"
    body: BlockStatement[170,376]
      body[0]: VariableDeclaration[173,239] kind="const"
        declarations: VariableDeclarator[179,238]
          id: Identifier[179,184] name="total"
          init: BinaryExpression[187,238] operator="+"
            left: BinaryExpression[187,224] operator="+"
              left: BinaryExpression[187,211] operator="+"
                left: Identifier[187,197] name="firstValue"
                right: Identifier[200,211] name="secondValue"
              right: Identifier[214,224] name="thirdValue"
            right: Identifier[227,238] name="fourthValue"
      body[1]: VariableDeclaration[241,254] kind="let"
        declarations: VariableDeclarator[245,253]
          id: Identifier[245,253] name="selected"
      body[2]: ExpressionStatement[256,327]
        expression: AssignmentExpression[256,326] operator="="
          left: Identifier[256,264] name="selected"
          right: LogicalExpression[267,326] operator="||"
            left: LogicalExpression[267,306] operator="||"
              left: MemberExpression[267,284]
                object: Identifier[267,272] name="input"
                property: Identifier[273,284] name="firstChoice"
              right: MemberExpression[288,306]
                object: Identifier[288,293] name="input"
                property: Identifier[294,306] name="secondChoice"
            right: MemberExpression[310,326]
              object: Identifier[310,315] name="input"
              property: Identifier[316,326] name="lastChoice"
      body[3]: ReturnStatement[329,374]
        argument: BinaryExpression[336,373] operator="+"
          left: BinaryExpression[336,360] operator="+"
            left: Identifier[336,346] name="firstValue"
            right: Identifier[349,360] name="secondValue"
          right: Identifier[363,373] name="thirdValue"
  body[3]: VariableDeclaration[377,445] kind="const"
    declarations: VariableDeclarator[383,444]
      id: Identifier[383,391] name="optional"
      init: ChainExpression[394,444]
        expression: CallExpression[394,444]
          callee: MemberExpression[394,442] optional
            object: CallExpression[394,431]
              callee: MemberExpression[394,429] optional
                object: CallExpression[394,416]
                  callee: MemberExpression[394,414] optional
                    object: Identifier[394,401] name="service"
                    property: Identifier[403,414] name="loadRecords"
                property: Identifier[418,429] name="filterValid"
            property: Identifier[433,442] name="takeFirst"
  body[4]: VariableDeclaration[446,519] kind="const"
    declarations: VariableDeclarator[452,518]
      id: Identifier[452,460] name="computed"
      init: CallExpression[463,518]
        callee: MemberExpression[463,516]
          object: MemberExpression[463,504] computed
            object: CallExpression[463,484]
              callee: MemberExpression[463,482]
                object: Identifier[463,470] name="service"
                property: Identifier[471,482] name="loadRecords"
            property: CallExpression[485,503]
              callee: Identifier[485,491] name="lookup"
              arguments: Literal[492,502] value="a.b && c" raw="\"a.b && c\""
          property: Identifier[505,516] name="filterValid"
  body[5]: VariableDeclaration[520,598] kind="const"
    declarations: VariableDeclarator[526,597]
      id: Identifier[526,533] name="literal"
      init: Literal[536,597] value="Keep this literal exactly: first && second + third.method()" raw="\"Keep this literal exactly: first && second + third.method()\""
  body[6]: VariableDeclaration[599,656] kind="const"
    declarations: VariableDeclarator[605,655]
      id: Identifier[605,613] name="template"
      init: TemplateLiteral[616,655]
        quasis: TemplateElement[617,654] value={"raw":"Keep this line\n  and this indentation","cooked":"Keep this line\n  and this indentation"} tail
```

## prints {"mode":"beautify"}: code

```
const allowed = isEnabled && hasPermission && isReady && hasCapacity;
const result = service.loadRecords().filterValid().sortByName().takeFirst();
function report(input) {
  const total = firstValue + secondValue + thirdValue + fourthValue;
  let selected;
  selected = input.firstChoice || input.secondChoice || input.lastChoice;
  return firstValue + secondValue + thirdValue;
}
const optional = service?.loadRecords()?.filterValid()?.takeFirst();
const computed = service.loadRecords()[lookup("a.b && c")].filterValid();
const literal = "Keep this literal exactly: first && second + third.method()";
const template = `Keep this line\n  and this indentation`;
```

## prints {"mode":"minify"}: code

```
const allowed=isEnabled&&hasPermission&&isReady&&hasCapacity;const result=service.loadRecords().filterValid().sortByName().takeFirst();function report(input){const total=firstValue+secondValue+thirdValue+fourthValue;let selected;selected=input.firstChoice||input.secondChoice||input.lastChoice;return firstValue+secondValue+thirdValue}const optional=service?.loadRecords()?.filterValid()?.takeFirst();const computed=service.loadRecords()[lookup("a.b && c")].filterValid();const literal="Keep this literal exactly: first && second + third.method()";const template=`Keep this line\n  and this indentation`;
```

## prints {"mode":"beautify","printWidth":30,"source":"input.js"}: code

```
const allowed =
  isEnabled &&
  hasPermission &&
  isReady &&
  hasCapacity;
const result =
  service.loadRecords()
    .filterValid()
    .sortByName()
    .takeFirst();
function report(input) {
  const total =
    firstValue + secondValue +
    thirdValue +
    fourthValue;
  let selected;
  selected =
    input.firstChoice ||
    input.secondChoice ||
    input.lastChoice;
  return firstValue +
    secondValue +
    thirdValue;
}
const optional =
  service?.loadRecords()
    ?.filterValid()
    ?.takeFirst();
const computed =
  service.loadRecords()[
    lookup("a.b && c")
  ]
    .filterValid();
const literal =
  "Keep this literal exactly: first && second + third.method()";
const template =
  `Keep this line\n  and this indentation`;
```

## prints {"mode":"copy"}: code

```
const allowed = isEnabled && hasPermission && isReady && hasCapacity;
const result = service.loadRecords().filterValid().sortByName().takeFirst();
function report(input) {
	const total = firstValue + secondValue + thirdValue + fourthValue;
	let selected;
	selected = input.firstChoice || input.secondChoice || input.lastChoice;
	return firstValue + secondValue + thirdValue;
}
const optional = service?.loadRecords()?.filterValid()?.takeFirst();
const computed = service.loadRecords()[lookup("a.b && c")].filterValid();
const literal = "Keep this literal exactly: first && second + third.method()";
const template = `Keep this line
  and this indentation`;

```
