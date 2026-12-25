## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,133|81,133|79,81]// class[134,139] name[140,144] {[145,146] name[148,154] name[155,159] =[160,161] num[162,163] ;[163,164] }[165,166] var[167,170] name[171,176] ;[176,177] function[178,186] name[187,191] ([191,192] )[192,193] {[194,195] return[197,203] function[204,212] name[213,214] ([214,215] name[215,216] )[216,217] {[218,219] return[222,228] new[229,232] name[233,237] ([237,238] )[238,239] ;[239,240] }[242,243] .[243,244] name[244,248] ([248,249] null[249,253] ,[253,254] name[255,260] )[260,261] ;[261,262] }[263,264] name[265,272] .[272,273] name[273,276] ([276,277] name[277,281] ([281,282] )[282,283] instanceof[284,294] name[295,299] ,[299,300] name[301,305] .[305,306] name[306,310] )[310,311] ;[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body[0]: ClassDeclaration[134,166]
    id: Identifier[140,144] name="Made"
    body: ClassBody[145,166]
      body: PropertyDefinition[148,164] static
        key: Identifier[155,159] name="size"
        value: Literal[162,163] value=1 raw="1"
  body[1]: VariableDeclaration[167,177] kind="var"
    declarations: VariableDeclarator[171,176]
      id: Identifier[171,176] name="later"
  body[2]: FunctionDeclaration[178,264]
    id: Identifier[187,191] name="make"
    body: BlockStatement[194,264]
      body: ReturnStatement[197,262]
        argument: CallExpression[204,261]
          callee: MemberExpression[204,248]
            object: FunctionExpression[204,243]
              id: Identifier[213,214] name="e"
              params: Identifier[215,216] name="e"
              body: BlockStatement[218,243]
                body: ReturnStatement[222,240]
                  argument: NewExpression[229,239]
                    callee: Identifier[233,237] name="Made"
            property: Identifier[244,248] name="call"
          arguments[0]: Literal[249,253] raw="null"
          arguments[1]: Identifier[255,260] name="later"
  body[3]: ExpressionStatement[265,312]
    expression: CallExpression[265,311]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments[0]: BinaryExpression[277,299] operator="instanceof"
        left: CallExpression[277,283]
          callee: Identifier[277,281] name="make"
        right: Identifier[295,299] name="Made"
      arguments[1]: MemberExpression[301,310]
        object: Identifier[301,305] name="Made"
        property: Identifier[306,310] name="size"
```

## prints {"mode":"beautify"}: code

```
class Made {
  static size=1;
}
var later;
function make() {
  return function e(e) {
    return new Made();
  }.call(null, later);
}
console.log(make() instanceof Made, Made.size);
```

## prints {"mode":"minify"}: code

```
class Made{static size=1}var later;function make(){return function e(e){return new Made}.call(null,later)}console.log(make()instanceof Made,Made.size);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
class e{static size=1}console.log(function(a){return new e}.call(null,void 0)instanceof e,e.size);
```

## prints {"mode":"copy"}: code

```
// A parameter spelling its function's own name still prints, unread as it is,
// so no name it reads from outside takes its new one.
class Made {
	static size = 1;
}
var later;
function make() {
	return function e(e) {
		return new Made();
	}.call(null, later);
}
console.log(make() instanceof Made, Made.size);

```
