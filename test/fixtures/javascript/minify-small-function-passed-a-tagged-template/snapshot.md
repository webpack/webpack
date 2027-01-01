## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] name[31,36] ;[36,37] }[38,39] function[40,48] name[49,52] ([52,53] name[53,60] )[60,61] {[62,63] name[65,72] .[72,73] name[73,76] ([76,77] name[77,84] .[84,85] name[85,88] .[88,89] name[89,93] ([93,94] )[94,95] )[95,96] ;[96,97] }[98,99] var[100,103] name[104,108] ;[108,109] {[110,111] class[113,118] name[119,125] {[126,127] name[130,134] =[135,136] comment[137,150|139,148|137,139]/* name[151,155] ([155,156] ([160,161] function[161,169] ([170,171] )[171,172] {[173,174] name[179,182] `[182,183] template[183,186]="${" `[186,187] ;[187,188] }[192,193] )[193,194] ([194,195] )[195,196] )[199,200] ;[200,201] }[203,204] name[206,210] =[211,212] name[213,219] ;[219,220] }[221,222] ([223,224] function[224,232] ([233,234] )[234,235] {[236,237] comment[239,252|241,250|239,241]/* name[253,257] ;[257,258] }[259,260] )[260,261] ([261,262] )[262,263] ;[263,264] name[265,272] .[272,273] name[273,276] ([276,277] new[277,280] name[281,285] ([285,286] )[286,287] .[287,288] name[288,292] )[292,293] ;[293,294] end=295
```

## parses: tree

```
Program[0,295] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,13] name="same"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,39]
      body: ReturnStatement[24,37]
        argument: Identifier[31,36] name="value"
  body[1]: FunctionDeclaration[40,99]
    id: Identifier[49,52] name="tag"
    params: Identifier[53,60] name="strings"
    body: BlockStatement[62,99]
      body: ExpressionStatement[65,97]
        expression: CallExpression[65,96]
          callee: MemberExpression[65,76]
            object: Identifier[65,72] name="console"
            property: Identifier[73,76] name="log"
          arguments: CallExpression[77,95]
            callee: MemberExpression[77,93]
              object: MemberExpression[77,88]
                object: Identifier[77,84] name="strings"
                property: Identifier[85,88] name="raw"
              property: Identifier[89,93] name="join"
  body[2]: VariableDeclaration[100,109] kind="var"
    declarations: VariableDeclarator[104,108]
      id: Identifier[104,108] name="made"
  body[3]: BlockStatement[110,222]
    body[0]: ClassDeclaration[113,204]
      id: Identifier[119,125] name="Tagged"
      body: ClassBody[126,204]
        body: PropertyDefinition[130,201]
          key: Identifier[130,134] name="text"
          value: CallExpression[151,200]
            callee: Identifier[151,155] name="same"
            arguments: CallExpression[160,196]
              callee: FunctionExpression[161,193]
                body: BlockStatement[173,193]
                  body: ExpressionStatement[179,188]
                    expression: TaggedTemplateExpression[179,187]
                      tag: Identifier[179,182] name="tag"
                      quasi: TemplateLiteral[182,187]
                        quasis: TemplateElement[183,186] value={"raw":"\\${","cooked":"${"} tail
    body[1]: ExpressionStatement[206,220]
      expression: AssignmentExpression[206,219] operator="="
        left: Identifier[206,210] name="made"
        right: Identifier[213,219] name="Tagged"
  body[4]: ExpressionStatement[223,264]
    expression: CallExpression[223,263]
      callee: FunctionExpression[224,260]
        body: BlockStatement[236,260]
          body: ExpressionStatement[253,258]
            expression: Identifier[253,257] name="same"
  body[5]: ExpressionStatement[265,294]
    expression: CallExpression[265,293]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments: MemberExpression[277,292]
        object: NewExpression[277,287]
          callee: Identifier[281,285] name="made"
        property: Identifier[288,292] name="text"
```

## prints {"mode":"beautify"}: code

```
function same(value) {
  return value;
}
function tag(strings) {
  console.log(strings.raw.join());
}
var made;
{
  class Tagged {
    text=same(
      function () {
        tag`\${`;
      }()
    );
  }
  made = Tagged;
}
(
  function () {
    same;
  }
)();
console.log((new made()).text);
```

## prints {"mode":"minify"}: code

```
function same(value){return value}function tag(strings){console.log(strings.raw.join())}var made;{class Tagged{text=same(function(){tag`\${`}())}made=Tagged}(function(){same})();console.log((new made).text);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
function tag(strings){console.log(strings.raw.join())}var made;made=class{text=void tag`\${`};console.log((new made).text);
```

## prints {"mode":"copy"}: code

```
function same(value) {
	return value;
}
function tag(strings) {
	console.log(strings.raw.join());
}
var made;
{
	class Tagged {
		text = /*#__PURE__*/ same(
			(function () {
				tag`\${`;
			})()
		);
	}
	made = Tagged;
}
(function () {
	/*#__PURE__*/ same;
})();
console.log(new made().text);

```
