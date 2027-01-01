## tokenizes: tokens

```
comment[0,74|2,74|0,2]// class[75,80] name[81,88] {[89,90] name[92,98] name[99,103] =[104,105] string[106,109|107,108]="X" ;[109,110] name[112,118] name[119,120] =[121,122] class[123,128] extends[129,136] name[137,144] {[145,146] }[146,147] ;[147,148] }[149,150] var[151,154] name[155,165] =[166,167] class[168,173] name[174,179] {[180,181] name[183,189] name[190,194] =[195,196] string[197,200|198,199]="X" ;[200,201] name[203,209] name[210,211] =[212,213] class[214,219] name[220,221] extends[222,229] name[230,235] {[236,237] }[237,238] ;[238,239] }[240,241] ;[241,242] comment[243,311|245,311|243,245]// var[312,315] name[316,322] ;[322,323] try[324,327] {[328,329] var[331,334] name[335,342] =[343,344] class[345,350] {[351,352] name[355,361] name[362,363] =[364,365] class[366,371] extends[372,379] name[380,387] {[388,389] }[389,390] ;[390,391] }[393,394] ;[394,395] }[396,397] catch[398,403] ([404,405] name[405,406] )[406,407] {[408,409] name[411,417] =[418,419] name[420,421] .[421,422] name[422,433] .[433,434] name[434,438] ;[438,439] }[440,441] name[442,449] .[449,450] name[450,453] ([453,454] name[454,460] )[460,461] ;[461,462] class[463,468] name[469,473] {[474,475] name[477,483] name[484,488] =[489,490] string[491,494|492,493]="R" ;[494,495] name[497,503] name[504,505] =[506,507] class[508,513] extends[514,521] name[522,526] {[527,528] }[528,529] ;[529,530] }[531,532] name[533,540] .[540,541] name[541,544] ([544,545] name[545,549] .[549,550] name[550,551] .[551,552] name[552,556] )[556,557] ;[557,558] end=559
```

## parses: tree

```
Program[0,559] sourceType="module"
  body[0]: ClassDeclaration[75,150]
    id: Identifier[81,88] name="Dropped"
    body: ClassBody[89,150]
      body[0]: PropertyDefinition[92,110] static
        key: Identifier[99,103] name="prop"
        value: Literal[106,109] value="X" raw="\"X\""
      body[1]: PropertyDefinition[112,148] static
        key: Identifier[119,120] name="Y"
        value: ClassExpression[123,147]
          superClass: Identifier[137,144] name="Dropped"
          body: ClassBody[145,147]
  body[1]: VariableDeclaration[151,242] kind="var"
    declarations: VariableDeclarator[155,241]
      id: Identifier[155,165] name="Expression"
      init: ClassExpression[168,241]
        id: Identifier[174,179] name="Named"
        body: ClassBody[180,241]
          body[0]: PropertyDefinition[183,201] static
            key: Identifier[190,194] name="prop"
            value: Literal[197,200] value="X" raw="\"X\""
          body[1]: PropertyDefinition[203,239] static
            key: Identifier[210,211] name="Y"
            value: ClassExpression[214,238]
              id: Identifier[220,221] name="Y"
              superClass: Identifier[230,235] name="Named"
              body: ClassBody[236,238]
  body[2]: VariableDeclaration[312,323] kind="var"
    declarations: VariableDeclarator[316,322]
      id: Identifier[316,322] name="thrown"
  body[3]: TryStatement[324,441]
    block: BlockStatement[328,397]
      body: VariableDeclaration[331,395] kind="var"
        declarations: VariableDeclarator[335,394]
          id: Identifier[335,342] name="Unnamed"
          init: ClassExpression[345,394]
            body: ClassBody[351,394]
              body: PropertyDefinition[355,391] static
                key: Identifier[362,363] name="Y"
                value: ClassExpression[366,390]
                  superClass: Identifier[380,387] name="Unnamed"
                  body: ClassBody[388,390]
    handler: CatchClause[398,441]
      param: Identifier[405,406] name="e"
      body: BlockStatement[408,441]
        body: ExpressionStatement[411,439]
          expression: AssignmentExpression[411,438] operator="="
            left: Identifier[411,417] name="thrown"
            right: MemberExpression[420,438]
              object: MemberExpression[420,433]
                object: Identifier[420,421] name="e"
                property: Identifier[422,433] name="constructor"
              property: Identifier[434,438] name="name"
  body[4]: ExpressionStatement[442,462]
    expression: CallExpression[442,461]
      callee: MemberExpression[442,453]
        object: Identifier[442,449] name="console"
        property: Identifier[450,453] name="log"
      arguments: Identifier[454,460] name="thrown"
  body[5]: ClassDeclaration[463,532]
    id: Identifier[469,473] name="Read"
    body: ClassBody[474,532]
      body[0]: PropertyDefinition[477,495] static
        key: Identifier[484,488] name="prop"
        value: Literal[491,494] value="R" raw="\"R\""
      body[1]: PropertyDefinition[497,530] static
        key: Identifier[504,505] name="Y"
        value: ClassExpression[508,529]
          superClass: Identifier[522,526] name="Read"
          body: ClassBody[527,529]
  body[6]: ExpressionStatement[533,558]
    expression: CallExpression[533,557]
      callee: MemberExpression[533,544]
        object: Identifier[533,540] name="console"
        property: Identifier[541,544] name="log"
      arguments: MemberExpression[545,556]
        object: MemberExpression[545,551]
          object: Identifier[545,549] name="Read"
          property: Identifier[550,551] name="Y"
        property: Identifier[552,556] name="prop"
```

## prints {"mode":"beautify"}: code

```
class Dropped {
  static prop="X";
  static Y=class extends Dropped {};
}
var Expression = class Named {
  static prop="X";
  static Y=class Y extends Named {};
};
var thrown;
try {
  var Unnamed = class {
    static Y=class extends Unnamed {};
  };
} catch (e) {
  thrown = e.constructor.name;
}
console.log(thrown);
class Read {
  static prop="R";
  static Y=class extends Read {};
}
console.log(Read.Y.prop);
```

## prints {"mode":"minify"}: code

```
class Dropped{static prop="X";static Y=class extends Dropped{}}var Expression=class Named{static prop="X";static Y=class Y extends Named{}};var thrown;try{var Unnamed=class{static Y=class extends Unnamed{}}}catch(e){thrown=e.constructor.name}console.log(thrown);class Read{static prop="R";static Y=class extends Read{}}console.log(Read.Y.prop);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0);class Read{static prop="R";static Y=class extends Read{}}console.log(Read.Y.prop);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class Dropped{static prop="X";static Y=class extends Dropped{}}var Expression=class Named{static prop="X";static Y=class extends Named{}},thrown;try{var Unnamed=class{static Y=class extends Unnamed{}}}catch(e){thrown=e.constructor.name}console.log(thrown);class Read{static prop="R";static Y=class extends Read{}}console.log(Read.Y.prop);
```

## prints {"mode":"copy"}: code

```
// A static value may extend the class it belongs to by that class's name.
class Dropped {
	static prop = "X";
	static Y = class extends Dropped {};
}
var Expression = class Named {
	static prop = "X";
	static Y = class Y extends Named {};
};
// An unnamed class's name is the `var`, not set yet, and so throws.
var thrown;
try {
	var Unnamed = class {
		static Y = class extends Unnamed {};
	};
} catch (e) {
	thrown = e.constructor.name;
}
console.log(thrown);
class Read {
	static prop = "R";
	static Y = class extends Read {};
}
console.log(Read.Y.prop);

```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
var thrown;try{var Unnamed=class{static Y=class extends Unnamed{}}}catch(e){thrown=e.constructor.name}console.log(thrown);class Read{static prop="R";static Y=class extends Read{}}console.log(Read.Y.prop);
```
