## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] ([11,12] name[15,31] ([31,32] {[32,33] name[38,42] :[42,43] true[44,48] }[51,52] )[52,53] )[54,55] .[56,57] name[57,64] ([64,65] name[65,71] =>[72,74] {[75,76] comment[79,85|81,85|79,81]// }[86,87] )[87,88] ;[88,89] this[91,95] .[95,96] name[96,113] =[114,115] this[116,120] .[120,121] name[121,126] .[126,127] name[127,134] ([134,135] name[137,138] .[138,139] name[139,146] ([146,147] this[147,151] .[151,152] name[152,170] ,[170,171] name[172,174] =>[175,177] name[178,180] ([180,181] )[181,182] )[182,183] .[186,187] name[187,193] ([193,194] this[194,198] .[198,199] name[199,205] .[205,206] name[206,230] )[230,231] .[234,235] name[235,241] ([241,242] name[242,249] )[249,250] )[251,252] ;[252,253] var[255,258] name[259,264] =[265,266] name[267,268] .[268,269] name[269,273] ([273,274] string[274,287|275,286]="example.php" )[287,288] .[291,292] name[292,296] ([296,297] name[297,303] )[303,304] .[307,308] name[308,312] ([312,313] name[313,319] )[319,320] ;[320,321] end=322
```

## parses: tree

```
Program[0,322] sourceType="module"
  body[0]: ExpressionStatement[0,89]
    expression: CallExpression[0,88]
      callee: MemberExpression[0,64]
        object: CallExpression[0,55]
          callee: MemberExpression[0,11]
            object: Identifier[0,6] name="Object"
            property: Identifier[7,11] name="keys"
          arguments: CallExpression[15,53]
            callee: Identifier[15,31] name="availableLocales"
            arguments: ObjectExpression[32,52]
              properties: Property[38,48] kind="init"
                key: Identifier[38,42] name="test"
                value: Literal[44,48] value=true raw="true"
        property: Identifier[57,64] name="forEach"
      arguments: ArrowFunctionExpression[65,87]
        params: Identifier[65,71] name="locale"
        body: BlockStatement[75,87]
  body[1]: ExpressionStatement[91,253]
    expression: AssignmentExpression[91,252] operator="="
      left: MemberExpression[91,113]
        object: ThisExpression[91,95]
        property: Identifier[96,113] name="layoutPartsToHide"
      right: CallExpression[116,252]
        callee: MemberExpression[116,134]
          object: MemberExpression[116,126]
            object: ThisExpression[116,120]
            property: Identifier[121,126] name="utils"
          property: Identifier[127,134] name="hashset"
        arguments: CallExpression[137,250]
          callee: MemberExpression[137,241]
            object: CallExpression[137,231]
              callee: MemberExpression[137,193]
                object: CallExpression[137,183]
                  callee: MemberExpression[137,146]
                    object: Identifier[137,138] name="_"
                    property: Identifier[139,146] name="flatMap"
                  arguments[0]: MemberExpression[147,170]
                    object: ThisExpression[147,151]
                    property: Identifier[152,170] name="visibilityHandlers"
                  arguments[1]: ArrowFunctionExpression[172,182] expression
                    params: Identifier[172,174] name="fn"
                    body: CallExpression[178,182]
                      callee: Identifier[178,180] name="fn"
                property: Identifier[187,193] name="concat"
              arguments: MemberExpression[194,230]
                object: MemberExpression[194,205]
                  object: ThisExpression[194,198]
                  property: Identifier[199,205] name="record"
                property: Identifier[206,230] name="resolved_legacy_visrules"
            property: Identifier[235,241] name="filter"
          arguments: Identifier[242,249] name="Boolean"
  body[2]: VariableDeclaration[255,321] kind="var"
    declarations: VariableDeclarator[259,320]
      id: Identifier[259,264] name="jqxhr"
      init: CallExpression[267,320]
        callee: MemberExpression[267,312]
          object: CallExpression[267,304]
            callee: MemberExpression[267,296]
              object: CallExpression[267,288]
                callee: MemberExpression[267,273]
                  object: Identifier[267,268] name="$"
                  property: Identifier[269,273] name="ajax"
                arguments: Literal[274,287] value="example.php" raw="\"example.php\""
              property: Identifier[292,296] name="done"
            arguments: Identifier[297,303] name="doneFn"
          property: Identifier[308,312] name="fail"
        arguments: Identifier[313,319] name="failFn"
```

## prints {"mode":"beautify"}: code

```
Object.keys(
  availableLocales({
    test: true,
  })
)
  .forEach((locale) => {});

this.layoutPartsToHide =
  this.utils.hashset(
    _.flatMap(this.visibilityHandlers, (fn) => fn()).concat(
      this.record.resolved_legacy_visrules
    )
      .filter(Boolean)
  );

var jqxhr = $.ajax("example.php").done(doneFn).fail(failFn);
```

## prints {"mode":"minify"}: code

```
Object.keys(availableLocales({test:true})).forEach(locale=>{});this.layoutPartsToHide=this.utils.hashset(_.flatMap(this.visibilityHandlers,fn=>fn()).concat(this.record.resolved_legacy_visrules).filter(Boolean));var jqxhr=$.ajax("example.php").done(doneFn).fail(failFn);
```

## prints {"mode":"copy"}: code

```
Object.keys(
  availableLocales({
    test: true
  })
)
.forEach(locale => {
  // ...
});

this.layoutPartsToHide = this.utils.hashset(
	_.flatMap(this.visibilityHandlers, fn => fn())
		.concat(this.record.resolved_legacy_visrules)
		.filter(Boolean)
);

var jqxhr = $.ajax("example.php")
  .done(doneFn)
  .fail(failFn);

```
