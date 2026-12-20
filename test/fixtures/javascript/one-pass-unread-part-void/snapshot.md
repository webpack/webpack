## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] !/~[11,12] function[12,20] ([21,22] name[22,23] )[23,24] {[25,26] name[28,29] =[30,31] num[32,33] ;[33,34] }[35,36] ([36,37] [[37,38] {[40,41] num[42,43] :[43,44] ([45,46] name[46,47] =[48,49] name[50,51] +/-[52,53] num[54,55] )[55,56] ,[56,57] name[58,64] :[64,65] ([66,67] name[67,68] =[69,70] num[71,72] +/-[73,74] name[75,76] )[76,77] }[78,79] ,[79,80] typeof[82,88] void[89,93] function[94,102] ([103,104] )[104,105] {[106,107] name[110,117] .[117,118] name[118,121] ([121,122] string[122,135|123,134]="typeof void" ,[135,136] name[137,138] )[138,139] ;[139,140] }[142,143] ([143,144] )[144,145] ][146,147] )[147,148] ;[148,149] [[150,151] name[151,152] ++/--[152,154] ,[154,155] void[156,160] function[161,169] ([170,171] )[171,172] {[173,174] name[176,183] .[183,184] name[184,187] ([187,188] string[188,194|189,193]="void" ,[194,195] name[196,197] )[197,198] ;[198,199] }[200,201] ([201,202] )[202,203] ][203,204] ;[204,205] name[206,207] ++/--[207,209] ,[209,210] [[211,212] name[212,213] ++/--[213,215] ,[215,216] void[217,221] function[222,230] ([231,232] )[232,233] {[234,235] name[237,244] .[244,245] name[245,248] ([248,249] string[249,256|250,255]="after" ,[256,257] name[258,259] )[259,260] ;[260,261] }[262,263] ([263,264] )[264,265] ][265,266] ;[266,267] ([268,269] {[269,270] name[271,272] :[272,273] name[274,275] ++/--[275,277] ,[277,278] name[279,280] :[280,281] void[282,286] function[287,295] ([296,297] )[297,298] {[299,300] name[302,309] .[309,310] name[310,313] ([313,314] string[314,324|315,323]="property" ,[324,325] name[326,327] )[327,328] ;[328,329] }[330,331] ([331,332] )[332,333] }[334,335] )[335,336] ;[336,337] name[338,345] .[345,346] name[346,349] ([349,350] name[350,351] )[351,352] ;[352,353] end=354
```

## parses: tree

```
Program[0,354] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: ExpressionStatement[11,149]
    expression: UnaryExpression[11,148] prefix operator="!"
      argument: CallExpression[12,148]
        callee: FunctionExpression[12,36]
          params: Identifier[22,23] name="a"
          body: BlockStatement[25,36]
            body: ExpressionStatement[28,34]
              expression: AssignmentExpression[28,33] operator="="
                left: Identifier[28,29] name="a"
                right: Literal[32,33] value=0 raw="0"
        arguments: ArrayExpression[37,147]
          elements[0]: ObjectExpression[40,79]
            properties[0]: Property[42,56] kind="init"
              key: Literal[42,43] value=0 raw="0"
              value: AssignmentExpression[46,55] operator="="
                left: Identifier[46,47] name="c"
                right: BinaryExpression[50,55] operator="+"
                  left: Identifier[50,51] name="c"
                  right: Literal[54,55] value=1 raw="1"
            properties[1]: Property[58,77] kind="init"
              key: Identifier[58,64] name="length"
              value: AssignmentExpression[67,76] operator="="
                left: Identifier[67,68] name="c"
                right: BinaryExpression[71,76] operator="+"
                  left: Literal[71,72] value=1 raw="1"
                  right: Identifier[75,76] name="c"
          elements[1]: UnaryExpression[82,145] prefix operator="typeof"
            argument: UnaryExpression[89,145] prefix operator="void"
              argument: CallExpression[94,145]
                callee: FunctionExpression[94,143]
                  body: BlockStatement[106,143]
                    body: ExpressionStatement[110,140]
                      expression: CallExpression[110,139]
                        callee: MemberExpression[110,121]
                          object: Identifier[110,117] name="console"
                          property: Identifier[118,121] name="log"
                        arguments[0]: Literal[122,135] value="typeof void" raw="\"typeof void\""
                        arguments[1]: Identifier[137,138] name="c"
  body[2]: ExpressionStatement[150,205]
    expression: ArrayExpression[150,204]
      elements[0]: UpdateExpression[151,154] operator="++"
        argument: Identifier[151,152] name="c"
      elements[1]: UnaryExpression[156,203] prefix operator="void"
        argument: CallExpression[161,203]
          callee: FunctionExpression[161,201]
            body: BlockStatement[173,201]
              body: ExpressionStatement[176,199]
                expression: CallExpression[176,198]
                  callee: MemberExpression[176,187]
                    object: Identifier[176,183] name="console"
                    property: Identifier[184,187] name="log"
                  arguments[0]: Literal[188,194] value="void" raw="\"void\""
                  arguments[1]: Identifier[196,197] name="c"
  body[3]: ExpressionStatement[206,267]
    expression: SequenceExpression[206,266]
      expressions[0]: UpdateExpression[206,209] operator="++"
        argument: Identifier[206,207] name="c"
      expressions[1]: ArrayExpression[211,266]
        elements[0]: UpdateExpression[212,215] operator="++"
          argument: Identifier[212,213] name="c"
        elements[1]: UnaryExpression[217,265] prefix operator="void"
          argument: CallExpression[222,265]
            callee: FunctionExpression[222,263]
              body: BlockStatement[234,263]
                body: ExpressionStatement[237,261]
                  expression: CallExpression[237,260]
                    callee: MemberExpression[237,248]
                      object: Identifier[237,244] name="console"
                      property: Identifier[245,248] name="log"
                    arguments[0]: Literal[249,256] value="after" raw="\"after\""
                    arguments[1]: Identifier[258,259] name="c"
  body[4]: ExpressionStatement[268,337]
    expression: ObjectExpression[269,335]
      properties[0]: Property[271,277] kind="init"
        key: Identifier[271,272] name="a"
        value: UpdateExpression[274,277] operator="++"
          argument: Identifier[274,275] name="c"
      properties[1]: Property[279,333] kind="init"
        key: Identifier[279,280] name="b"
        value: UnaryExpression[282,333] prefix operator="void"
          argument: CallExpression[287,333]
            callee: FunctionExpression[287,331]
              body: BlockStatement[299,331]
                body: ExpressionStatement[302,329]
                  expression: CallExpression[302,328]
                    callee: MemberExpression[302,313]
                      object: Identifier[302,309] name="console"
                      property: Identifier[310,313] name="log"
                    arguments[0]: Literal[314,324] value="property" raw="\"property\""
                    arguments[1]: Identifier[326,327] name="c"
  body[5]: ExpressionStatement[338,353]
    expression: CallExpression[338,352]
      callee: MemberExpression[338,349]
        object: Identifier[338,345] name="console"
        property: Identifier[346,349] name="log"
      arguments: Identifier[350,351] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
!function (a) {
  a = 0;
}(
  [
    { 0: c = c + 1, length: c = 1 + c },
    typeof void function () {
      console.log("typeof void", c);
    }()
  ]
);
[
  c++,
  void function () {
    console.log("void", c);
  }()
];
c++,
[
  c++,
  void function () {
    console.log("after", c);
  }()
];
(
  {
    a: c++,
    b: void function () {
      console.log("property", c);
    }()
  }
);
console.log(c);
```

## prints {"mode":"minify"}: code

```
var c=0;!function(a){a=0}([{0:c=c+1,length:c=1+c},typeof void function(){console.log("typeof void",c)}()]);[c++,void function(){console.log("void",c)}()];c++,[c++,void function(){console.log("after",c)}()];({a:c++,b:void function(){console.log("property",c)}()});console.log(c);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var c=0;c+=1,c=1+c,function(){console.log("typeof void",c)}(),c++,console.log("void",c),c++,c++,console.log("after",c),c++,console.log("property",c),console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=0;c+=1,c=1+c,function(){console.log("typeof void",c)}(),c++,console.log("void",c),c++,c++,console.log("after",c),c++,console.log("property",c),console.log(c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
!function (a) {
	a = 0;
}([
	{ 0: (c = c + 1), length: (c = 1 + c) },
	typeof void function () {
		console.log("typeof void", c);
	}()
]);
[c++, void function () {
	console.log("void", c);
}()];
c++, [c++, void function () {
	console.log("after", c);
}()];
({ a: c++, b: void function () {
	console.log("property", c);
}() });
console.log(c);

```
