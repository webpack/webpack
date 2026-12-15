## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[15,19] :[19,20] function[21,29] ([30,31] name[31,36] )[36,37] {[38,39] name[42,49] .[49,50] name[50,53] ([53,54] string[54,60|55,59]="read" ,[60,61] name[62,67] )[67,68] ;[68,69] return[72,78] function[79,87] ([88,89] )[89,90] {[91,92] return[96,102] this[103,107] ==/!=/===/!==[108,111] name[112,117] ?[118,119] string[120,127|121,126]="bound" :[128,129] string[130,139|131,138]="unbound" ;[139,140] }[143,144] ;[144,145] }[147,148] }[149,150] ;[150,151] function[152,160] name[161,167] ([167,168] name[168,172] )[172,173] {[174,175] name[177,184] .[184,185] name[185,188] ([188,189] ([192,193] function[193,201] ([202,203] name[203,206] )[206,207] {[208,209] return[213,219] name[220,223] ([223,224] )[224,225] ;[225,226] }[229,230] )[230,231] ([231,232] ([232,233] name[233,237] ,[237,238] name[239,244] .[244,245] name[245,249] ([249,250] string[250,258|251,257]="second" )[258,259] )[259,260] )[260,261] )[263,264] ;[264,265] }[266,267] name[268,274] ([274,275] name[275,280] )[280,281] ;[281,282] name[283,290] .[290,291] name[291,294] ([294,295] name[295,300] .[300,301] name[301,305] ([305,306] string[306,313|307,312]="again" )[313,314] ([314,315] )[315,316] )[316,317] ;[317,318] end=319
```

## parses: tree

```
Program[0,319] sourceType="module"
  body[0]: VariableDeclaration[0,151] kind="var"
    declarations: VariableDeclarator[4,150]
      id: Identifier[4,9] name="store"
      init: ObjectExpression[12,150]
        properties: Property[15,148] kind="init"
          key: Identifier[15,19] name="read"
          value: FunctionExpression[21,148]
            params: Identifier[31,36] name="label"
            body: BlockStatement[38,148]
              body[0]: ExpressionStatement[42,69]
                expression: CallExpression[42,68]
                  callee: MemberExpression[42,53]
                    object: Identifier[42,49] name="console"
                    property: Identifier[50,53] name="log"
                  arguments[0]: Literal[54,60] value="read" raw="\"read\""
                  arguments[1]: Identifier[62,67] name="label"
              body[1]: ReturnStatement[72,145]
                argument: FunctionExpression[79,144]
                  body: BlockStatement[91,144]
                    body: ReturnStatement[96,140]
                      argument: ConditionalExpression[103,139]
                        test: BinaryExpression[103,117] operator="==="
                          left: ThisExpression[103,107]
                          right: Identifier[112,117] name="store"
                        consequent: Literal[120,127] value="bound" raw="\"bound\""
                        alternate: Literal[130,139] value="unbound" raw="\"unbound\""
  body[1]: FunctionDeclaration[152,267]
    id: Identifier[161,167] name="second"
    params: Identifier[168,172] name="skip"
    body: BlockStatement[174,267]
      body: ExpressionStatement[177,265]
        expression: CallExpression[177,264]
          callee: MemberExpression[177,188]
            object: Identifier[177,184] name="console"
            property: Identifier[185,188] name="log"
          arguments: CallExpression[192,261]
            callee: FunctionExpression[193,230]
              params: Identifier[203,206] name="run"
              body: BlockStatement[208,230]
                body: ReturnStatement[213,226]
                  argument: CallExpression[220,225]
                    callee: Identifier[220,223] name="run"
            arguments: SequenceExpression[233,259]
              expressions[0]: Identifier[233,237] name="skip"
              expressions[1]: CallExpression[239,259]
                callee: MemberExpression[239,249]
                  object: Identifier[239,244] name="store"
                  property: Identifier[245,249] name="read"
                arguments: Literal[250,258] value="second" raw="\"second\""
  body[2]: ExpressionStatement[268,282]
    expression: CallExpression[268,281]
      callee: Identifier[268,274] name="second"
      arguments: Identifier[275,280] name="store"
  body[3]: ExpressionStatement[283,318]
    expression: CallExpression[283,317]
      callee: MemberExpression[283,294]
        object: Identifier[283,290] name="console"
        property: Identifier[291,294] name="log"
      arguments: CallExpression[295,316]
        callee: CallExpression[295,314]
          callee: MemberExpression[295,305]
            object: Identifier[295,300] name="store"
            property: Identifier[301,305] name="read"
          arguments: Literal[306,313] value="again" raw="\"again\""
```

## prints {"mode":"beautify"}: code

```
var store =
  {
    read: function(label) {
      console.log("read", label);
      return function() {
        return this === store ? "bound" : "unbound";
      };
    }
  };
function second(skip) {
  console.log(
    function(run) {
      return run();
    }((skip, store.read("second")))
  );
}
second(store);
console.log(store.read("again")());
```

## prints {"mode":"minify"}: code

```
var store={read:function(label){console.log("read",label);return function(){return this===store?"bound":"unbound"}}};function second(skip){console.log(function(run){return run()}((skip,store.read("second"))))}second(store);console.log(store.read("again")());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var store={read:function(label){return console.log("read",label),function(){return this===store?"bound":"unbound"}}};(function(skip){console.log(store.read("second")())})(store);console.log(store.read("again")());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var store={read:function(label){return console.log("read",label),function(){return this===store?"bound":"unbound"}}};function second(skip){console.log(store.read("second")())}second(store),console.log(store.read("again")());
```

## prints {"mode":"copy"}: code

```
var store = {
	read: function (label) {
		console.log("read", label);
		return function () {
			return this === store ? "bound" : "unbound";
		};
	}
};
function second(skip) {
	console.log(
		(function (run) {
			return run();
		})((skip, store.read("second")))
	);
}
second(store);
console.log(store.read("again")());

```
