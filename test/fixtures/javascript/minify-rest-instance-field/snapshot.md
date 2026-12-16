## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,156|80,156|78,80]// comment[157,214|159,214|157,159]// var[215,218] name[219,227] =[228,229] ([230,231] function[231,239] ([240,241] ...[241,244] name[244,248] )[248,249] {[250,251] return[253,259] class[260,265] {[266,267] name[270,275] =[276,277] name[278,282] ;[282,283] }[285,286] ;[286,287] }[288,289] )[289,290] ([290,291] )[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] new[306,309] name[310,318] ([318,319] )[319,320] .[320,321] name[321,326] ==/!=/===/!==[327,330] new[331,334] name[335,343] ([343,344] )[344,345] .[345,346] name[346,351] )[351,352] ;[352,353] var[355,358] name[359,365] =[366,367] ([368,369] function[369,377] ([378,379] ...[379,382] name[382,386] )[386,387] {[388,389] return[391,397] class[398,403] {[404,405] name[408,414] name[415,420] =[421,422] name[423,427] ;[427,428] }[430,431] ;[431,432] }[433,434] )[434,435] ([435,436] )[436,437] ;[437,438] name[439,446] .[446,447] name[447,450] ([450,451] name[451,457] .[457,458] name[458,463] ==/!=/===/!==[464,467] name[468,474] .[474,475] name[475,480] )[480,481] ;[481,482] end=483
```

## parses: tree

```
Program[0,483] sourceType="module"
  body[0]: VariableDeclaration[215,293] kind="var"
    declarations: VariableDeclarator[219,292]
      id: Identifier[219,227] name="Instance"
      init: CallExpression[230,292]
        callee: FunctionExpression[231,289]
          params: RestElement[241,248]
            argument: Identifier[244,248] name="rest"
          body: BlockStatement[250,289]
            body: ReturnStatement[253,287]
              argument: ClassExpression[260,286]
                body: ClassBody[266,286]
                  body: PropertyDefinition[270,283]
                    key: Identifier[270,275] name="value"
                    value: Identifier[278,282] name="rest"
  body[1]: ExpressionStatement[294,353]
    expression: CallExpression[294,352]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments: BinaryExpression[306,351] operator="==="
        left: MemberExpression[306,326]
          object: NewExpression[306,320]
            callee: Identifier[310,318] name="Instance"
          property: Identifier[321,326] name="value"
        right: MemberExpression[331,351]
          object: NewExpression[331,345]
            callee: Identifier[335,343] name="Instance"
          property: Identifier[346,351] name="value"
  body[2]: VariableDeclaration[355,438] kind="var"
    declarations: VariableDeclarator[359,437]
      id: Identifier[359,365] name="Static"
      init: CallExpression[368,437]
        callee: FunctionExpression[369,434]
          params: RestElement[379,386]
            argument: Identifier[382,386] name="rest"
          body: BlockStatement[388,434]
            body: ReturnStatement[391,432]
              argument: ClassExpression[398,431]
                body: ClassBody[404,431]
                  body: PropertyDefinition[408,428] static
                    key: Identifier[415,420] name="value"
                    value: Identifier[423,427] name="rest"
  body[3]: ExpressionStatement[439,482]
    expression: CallExpression[439,481]
      callee: MemberExpression[439,450]
        object: Identifier[439,446] name="console"
        property: Identifier[447,450] name="log"
      arguments: BinaryExpression[451,480] operator="==="
        left: MemberExpression[451,463]
          object: Identifier[451,457] name="Static"
          property: Identifier[458,463] name="value"
        right: MemberExpression[468,480]
          object: Identifier[468,474] name="Static"
          property: Identifier[475,480] name="value"
```

## prints {"mode":"beautify"}: code

```
var Instance =
  function (...rest) {
    return class {
      value=rest;
    };
  }();
console.log((new Instance()).value === (new Instance()).value);

var Static =
  function (...rest) {
    return class {
      static value=rest;
    };
  }();
console.log(Static.value === Static.value);
```

## prints {"mode":"minify"}: code

```
var Instance=function(...rest){return class{value=rest}}();console.log((new Instance).value===(new Instance).value);var Static=function(...rest){return class{static value=rest}}();console.log(Static.value===Static.value);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var Instance=function(...rest){return class{value=rest}}();console.log((new Instance).value===(new Instance).value);var Static=class{static value=[]};console.log(Static.value===Static.value);
```

## prints {"mode":"copy"}: code

```
// A rest parameter passed nothing is read whole as `[]` only where that read
// runs once: an instance field runs once for each instance, so each would get
// its own array, while a static field runs once and may.
var Instance = (function (...rest) {
	return class {
		value = rest;
	};
})();
console.log(new Instance().value === new Instance().value);

var Static = (function (...rest) {
	return class {
		static value = rest;
	};
})();
console.log(Static.value === Static.value);

```
