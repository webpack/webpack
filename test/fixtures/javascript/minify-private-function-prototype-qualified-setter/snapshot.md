## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,20] ([20,21] string[21,23|22,22]="" )[23,24] ;[24,25] }[26,27] )[27,28] ([28,29] )[29,30] ;[30,31] name[32,42] .[42,43] name[43,49] .[49,50] name[50,64] ([64,65] name[65,71] .[71,72] name[72,81] ,[81,82] string[83,94|84,93]="qualified" ,[94,95] {[96,97] name[99,111] :[111,112] true[113,117] ,[117,118] name[120,123] ([123,124] name[124,129] )[129,130] {[131,132] name[135,142] .[142,143] name[143,146] ([146,147] string[147,158|148,157]="qualified" ,[158,159] name[160,165] )[165,166] ;[166,167] }[169,170] }[171,172] )[172,173] ;[173,174] ([175,176] function[176,184] ([185,186] )[186,187] {[188,189] function[191,199] name[200,215] ([215,216] )[216,217] {[218,219] }[219,220] name[222,237] .[237,238] name[238,247] .[247,248] name[248,257] =[258,259] num[260,262] ;[262,263] }[264,265] )[265,266] ([266,267] )[267,268] ;[268,269] end=270
```

## parses: tree

```
Program[0,270] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: CallExpression[0,30]
      callee: FunctionExpression[1,27]
        body: BlockStatement[13,27]
          body: ExpressionStatement[16,25]
            expression: CallExpression[16,24]
              callee: Identifier[16,20] name="eval"
              arguments: Literal[21,23] raw="\"\""
  body[1]: ExpressionStatement[32,174]
    expression: CallExpression[32,173]
      callee: MemberExpression[32,64]
        object: MemberExpression[32,49]
          object: Identifier[32,42] name="globalThis"
          property: Identifier[43,49] name="Object"
        property: Identifier[50,64] name="defineProperty"
      arguments[0]: MemberExpression[65,81]
        object: Identifier[65,71] name="Object"
        property: Identifier[72,81] name="prototype"
      arguments[1]: Literal[83,94] value="qualified" raw="\"qualified\""
      arguments[2]: ObjectExpression[96,172]
        properties[0]: Property[99,117] kind="init"
          key: Identifier[99,111] name="configurable"
          value: Literal[113,117] value=true raw="true"
        properties[1]: Property[120,170] method kind="init"
          key: Identifier[120,123] name="set"
          value: FunctionExpression[123,170]
            params: Identifier[124,129] name="value"
            body: BlockStatement[131,170]
              body: ExpressionStatement[135,167]
                expression: CallExpression[135,166]
                  callee: MemberExpression[135,146]
                    object: Identifier[135,142] name="console"
                    property: Identifier[143,146] name="log"
                  arguments[0]: Literal[147,158] value="qualified" raw="\"qualified\""
                  arguments[1]: Identifier[160,165] name="value"
  body[2]: ExpressionStatement[175,269]
    expression: CallExpression[175,268]
      callee: FunctionExpression[176,265]
        body: BlockStatement[188,265]
          body[0]: FunctionDeclaration[191,220]
            id: Identifier[200,215] name="QualifiedSetter"
            body: BlockStatement[218,220]
          body[1]: ExpressionStatement[222,263]
            expression: AssignmentExpression[222,262] operator="="
              left: MemberExpression[222,257]
                object: MemberExpression[222,247]
                  object: Identifier[222,237] name="QualifiedSetter"
                  property: Identifier[238,247] name="prototype"
                property: Identifier[248,257] name="qualified"
              right: Literal[260,262] value=14 raw="14"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    eval("");
  }
)();
globalThis.Object.defineProperty(
  Object.prototype,
  "qualified",
  {
    configurable: true,
    set(value) {
      console.log("qualified", value);
    },
  }
);
(
  function () {
    function QualifiedSetter() {}
    QualifiedSetter.prototype.qualified = 14;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){eval("")})();globalThis.Object.defineProperty(Object.prototype,"qualified",{configurable:true,set(value){console.log("qualified",value)}});(function(){function QualifiedSetter(){}QualifiedSetter.prototype.qualified=14})();
```

## prints {"compress":{},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
!function(){eval("")}(),globalThis.Object.defineProperty(Object.prototype,"qualified",{configurable:!0,set(value){console.log("qualified",value)}});(function(){}).prototype.qualified=14;
```

## prints {"mode":"copy"}: code

```
(function () {
	eval("");
})();
globalThis.Object.defineProperty(Object.prototype, "qualified", {
	configurable: true,
	set(value) {
		console.log("qualified", value);
	}
});
(function () {
	function QualifiedSetter() {}
	QualifiedSetter.prototype.qualified = 14;
})();

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
!function(){eval("")}(),globalThis.Object.defineProperty(Object.prototype,"qualified",{configurable:!0,set(value){console.log("qualified",value)}});(function(){}).prototype.qualified=14;
```
