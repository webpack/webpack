## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[16,20] :[20,21] string[22,30|23,29]="target" ,[30,31] name[33,37] :[37,38] function[39,47] ([48,49] )[49,50] {[51,52] return[55,61] this[62,66] &&[67,69] this[70,74] .[74,75] name[75,79] ==/!=/===/!==[80,83] string[84,92|85,91]="target" ?[93,94] this[95,99] .[99,100] name[100,104] :[105,106] string[107,116|108,115]="unbound" ;[116,117] }[119,120] }[121,122] ;[122,123] function[124,132] name[133,140] ([140,141] name[141,147] )[147,148] {[149,150] name[152,155] name[156,162] =[163,164] name[165,171] .[171,172] name[172,176] ;[176,177] return[179,185] ([186,187] num[187,188] ,[188,189] name[190,196] )[196,197] ([197,198] )[198,199] ;[199,200] }[201,202] function[203,211] name[212,217] ([217,218] name[218,224] )[224,225] {[226,227] name[229,232] name[233,239] =[240,241] name[242,248] .[248,249] name[249,253] ;[253,254] return[256,262] name[263,269] .[269,270] name[270,274] ([274,275] )[275,276] +/-[277,278] string[279,282|280,281]="," +/-[283,284] ([285,286] num[286,287] ,[287,288] name[289,295] )[295,296] ([296,297] )[297,298] ;[298,299] }[300,301] name[302,309] .[309,310] name[310,313] ([313,314] name[314,321] ([321,322] name[322,328] )[328,329] ,[329,330] name[331,336] ([336,337] name[337,343] )[343,344] )[344,345] ;[345,346] end=347
```

## parses: tree

```
Program[0,347] sourceType="module"
  body[0]: VariableDeclaration[0,123] kind="var"
    declarations: VariableDeclarator[4,122]
      id: Identifier[4,10] name="target"
      init: ObjectExpression[13,122]
        properties[0]: Property[16,30] kind="init"
          key: Identifier[16,20] name="name"
          value: Literal[22,30] value="target" raw="\"target\""
        properties[1]: Property[33,120] kind="init"
          key: Identifier[33,37] name="read"
          value: FunctionExpression[39,120]
            body: BlockStatement[51,120]
              body: ReturnStatement[55,117]
                argument: ConditionalExpression[62,116]
                  test: LogicalExpression[62,92] operator="&&"
                    left: ThisExpression[62,66]
                    right: BinaryExpression[70,92] operator="==="
                      left: MemberExpression[70,79]
                        object: ThisExpression[70,74]
                        property: Identifier[75,79] name="name"
                      right: Literal[84,92] value="target" raw="\"target\""
                  consequent: MemberExpression[95,104]
                    object: ThisExpression[95,99]
                    property: Identifier[100,104] name="name"
                  alternate: Literal[107,116] value="unbound" raw="\"unbound\""
  body[1]: FunctionDeclaration[124,202]
    id: Identifier[133,140] name="unbound"
    params: Identifier[141,147] name="object"
    body: BlockStatement[149,202]
      body[0]: VariableDeclaration[152,177] kind="let"
        declarations: VariableDeclarator[156,176]
          id: Identifier[156,162] name="method"
          init: MemberExpression[165,176]
            object: Identifier[165,171] name="object"
            property: Identifier[172,176] name="read"
      body[1]: ReturnStatement[179,200]
        argument: CallExpression[186,199]
          callee: SequenceExpression[187,196]
            expressions[0]: Literal[187,188] value=0 raw="0"
            expressions[1]: Identifier[190,196] name="method"
  body[2]: FunctionDeclaration[203,301]
    id: Identifier[212,217] name="bound"
    params: Identifier[218,224] name="object"
    body: BlockStatement[226,301]
      body[0]: VariableDeclaration[229,254] kind="let"
        declarations: VariableDeclarator[233,253]
          id: Identifier[233,239] name="method"
          init: MemberExpression[242,253]
            object: Identifier[242,248] name="object"
            property: Identifier[249,253] name="read"
      body[1]: ReturnStatement[256,299]
        argument: BinaryExpression[263,298] operator="+"
          left: BinaryExpression[263,282] operator="+"
            left: CallExpression[263,276]
              callee: MemberExpression[263,274]
                object: Identifier[263,269] name="object"
                property: Identifier[270,274] name="read"
            right: Literal[279,282] value="," raw="\",\""
          right: CallExpression[285,298]
            callee: SequenceExpression[286,295]
              expressions[0]: Literal[286,287] value=0 raw="0"
              expressions[1]: Identifier[289,295] name="method"
  body[3]: ExpressionStatement[302,346]
    expression: CallExpression[302,345]
      callee: MemberExpression[302,313]
        object: Identifier[302,309] name="console"
        property: Identifier[310,313] name="log"
      arguments[0]: CallExpression[314,329]
        callee: Identifier[314,321] name="unbound"
        arguments: Identifier[322,328] name="target"
      arguments[1]: CallExpression[331,344]
        callee: Identifier[331,336] name="bound"
        arguments: Identifier[337,343] name="target"
```

## prints {"mode":"beautify"}: code

```
var target =
  {
    name: "target",
    read: function() {
      return this && this.name === "target" ? this.name : "unbound";
    }
  };
function unbound(object) {
  let method = object.read;
  return (0, method)();
}
function bound(object) {
  let method = object.read;
  return object.read() + "," + (0, method)();
}
console.log(unbound(target), bound(target));
```

## prints {"mode":"minify"}: code

```
var target={name:"target",read:function(){return this&&this.name==="target"?this.name:"unbound"}};function unbound(object){let method=object.read;return(0,method)()}function bound(object){let method=object.read;return object.read()+","+(0,method)()}console.log(unbound(target),bound(target));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var target={name:"target",read:function(){return this&&this.name==="target"?this.name:"unbound"}};function unbound(object){return(0,object.read)()}function bound(object){let method=object.read;return object.read()+","+method()}console.log(unbound(target),bound(target));
```

## prints {"mode":"copy"}: code

```
var target = {
	name: "target",
	read: function () {
		return this && this.name === "target" ? this.name : "unbound";
	}
};
function unbound(object) {
	let method = object.read;
	return (0, method)();
}
function bound(object) {
	let method = object.read;
	return object.read() + "," + (0, method)();
}
console.log(unbound(target), bound(target));

```
