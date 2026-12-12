## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,104|75,104|73,75]// var[105,108] name[109,115] =[116,117] [[118,119] num[119,120] ,[120,121] +/-[122,123] num[123,124] ,[124,125] num[126,127] ,[127,128] string[129,132|130,131]="2" ,[132,133] string[134,137|135,136]="x" ,[137,138] null[139,143] ,[143,144] name[145,154] ,[154,155] true[156,160] ,[160,161] [[162,163] num[163,164] ][164,165] ,[165,166] name[167,170] ,[170,171] name[172,180] ][180,181] ;[181,182] name[183,189] .[189,190] name[190,197] ([197,198] function[198,206] ([207,208] name[208,209] )[209,210] {[211,212] name[214,221] .[221,222] name[222,225] ([225,226] num[226,227] +/-[228,229] +/-[230,231] name[231,232] ,[232,233] num[234,235] +/-[236,237] +/-[238,239] name[239,240] ,[240,241] string[242,245|243,244]="s" +/-[246,247] ([248,249] num[249,250] +/-[251,252] +/-[253,254] name[254,255] )[255,256] ,[256,257] num[258,259] +/-[260,261] +/-[262,263] name[263,264] +/-[265,266] string[267,270|268,269]="s" ,[270,271] num[272,275] +/-[276,277] +/-[278,279] name[279,280] )[280,281] ;[281,282] name[284,291] .[291,292] name[292,295] ([295,296] num[296,297] /[298,299] ([300,301] num[301,302] +/-[303,304] +/-[305,306] name[306,307] )[307,308] ,[308,309] num[310,311] /[312,313] ([314,315] num[315,316] +/-[317,318] +/-[319,320] name[320,321] )[321,322] ,[322,323] num[324,325] +/-[326,327] ([328,329] num[329,330] +/-[331,332] +/-[333,334] name[334,335] )[335,336] ,[336,337] +/-[338,339] num[339,340] +/-[341,342] +/-[343,344] name[344,345] )[345,346] ;[346,347] }[348,349] )[349,350] ;[350,351] var[352,355] name[356,363] =[364,365] {[366,367] name[369,376] :[376,377] function[378,386] ([387,388] )[388,389] {[390,391] name[394,401] .[401,402] name[402,405] ([405,406] string[406,417|407,416]="converted" )[417,418] ;[418,419] return[422,428] num[429,430] ;[430,431] }[433,434] }[435,436] ;[436,437] name[438,445] .[445,446] name[446,449] ([449,450] num[450,451] +/-[452,453] +/-[454,455] name[455,462] ,[462,463] num[464,465] +/-[466,467] +/-[468,469] name[469,476] )[476,477] ;[477,478] var[479,482] name[483,487] =[488,489] {[490,491] name[493,496] name[497,498] ([498,499] )[499,500] {[501,502] name[505,512] .[512,513] name[513,516] ([516,517] string[517,523|518,522]="read" )[523,524] ;[524,525] return[528,534] string[535,538|536,537]="3" ;[538,539] }[541,542] }[543,544] ;[544,545] name[546,553] .[553,554] name[554,557] ([557,558] num[558,559] +/-[560,561] +/-[562,563] name[563,567] .[567,568] name[568,569] ,[569,570] num[571,572] +/-[573,574] +/-[575,576] name[576,580] .[580,581] name[581,582] )[582,583] ;[583,584] end=585
```

## parses: tree

```
Program[0,585] sourceType="module"
  body[0]: VariableDeclaration[105,182] kind="var"
    declarations: VariableDeclarator[109,181]
      id: Identifier[109,115] name="values"
      init: ArrayExpression[118,181]
        elements[0]: Literal[119,120] value=0 raw="0"
        elements[1]: UnaryExpression[122,124] prefix operator="-"
          argument: Literal[123,124] value=0 raw="0"
        elements[2]: Literal[126,127] value=1 raw="1"
        elements[3]: Literal[129,132] value="2" raw="\"2\""
        elements[4]: Literal[134,137] value="x" raw="\"x\""
        elements[5]: Literal[139,143] raw="null"
        elements[6]: Identifier[145,154] name="undefined"
        elements[7]: Literal[156,160] value=true raw="true"
        elements[8]: ArrayExpression[162,165]
          elements: Literal[163,164] value=3 raw="3"
        elements[9]: Identifier[167,170] name="NaN"
        elements[10]: Identifier[172,180] name="Infinity"
  body[1]: ExpressionStatement[183,351]
    expression: CallExpression[183,350]
      callee: MemberExpression[183,197]
        object: Identifier[183,189] name="values"
        property: Identifier[190,197] name="forEach"
      arguments: FunctionExpression[198,349]
        params: Identifier[208,209] name="a"
        body: BlockStatement[211,349]
          body[0]: ExpressionStatement[214,282]
            expression: CallExpression[214,281]
              callee: MemberExpression[214,225]
                object: Identifier[214,221] name="console"
                property: Identifier[222,225] name="log"
              arguments[0]: BinaryExpression[226,232] operator="+"
                left: Literal[226,227] value=1 raw="1"
                right: UnaryExpression[230,232] prefix operator="+"
                  argument: Identifier[231,232] name="a"
              arguments[1]: BinaryExpression[234,240] operator="+"
                left: Literal[234,235] value=1 raw="1"
                right: UnaryExpression[238,240] prefix operator="-"
                  argument: Identifier[239,240] name="a"
              arguments[2]: BinaryExpression[242,256] operator="+"
                left: Literal[242,245] value="s" raw="\"s\""
                right: BinaryExpression[249,255] operator="+"
                  left: Literal[249,250] value=1 raw="1"
                  right: UnaryExpression[253,255] prefix operator="+"
                    argument: Identifier[254,255] name="a"
              arguments[3]: BinaryExpression[258,270] operator="+"
                left: BinaryExpression[258,264] operator="+"
                  left: Literal[258,259] value=1 raw="1"
                  right: UnaryExpression[262,264] prefix operator="+"
                    argument: Identifier[263,264] name="a"
                right: Literal[267,270] value="s" raw="\"s\""
              arguments[4]: BinaryExpression[272,280] operator="+"
                left: Literal[272,275] value=0.5 raw="0.5"
                right: UnaryExpression[278,280] prefix operator="+"
                  argument: Identifier[279,280] name="a"
          body[1]: ExpressionStatement[284,347]
            expression: CallExpression[284,346]
              callee: MemberExpression[284,295]
                object: Identifier[284,291] name="console"
                property: Identifier[292,295] name="log"
              arguments[0]: BinaryExpression[296,308] operator="/"
                left: Literal[296,297] value=1 raw="1"
                right: BinaryExpression[301,307] operator="+"
                  left: Literal[301,302] value=0 raw="0"
                  right: UnaryExpression[305,307] prefix operator="+"
                    argument: Identifier[306,307] name="a"
              arguments[1]: BinaryExpression[310,322] operator="/"
                left: Literal[310,311] value=1 raw="1"
                right: BinaryExpression[315,321] operator="+"
                  left: Literal[315,316] value=0 raw="0"
                  right: UnaryExpression[319,321] prefix operator="-"
                    argument: Identifier[320,321] name="a"
              arguments[2]: BinaryExpression[324,336] operator="-"
                left: Literal[324,325] value=2 raw="2"
                right: BinaryExpression[329,335] operator="+"
                  left: Literal[329,330] value=1 raw="1"
                  right: UnaryExpression[333,335] prefix operator="+"
                    argument: Identifier[334,335] name="a"
              arguments[3]: BinaryExpression[338,345] operator="+"
                left: UnaryExpression[338,340] prefix operator="-"
                  argument: Literal[339,340] value=0 raw="0"
                right: UnaryExpression[343,345] prefix operator="+"
                  argument: Identifier[344,345] name="a"
  body[2]: VariableDeclaration[352,437] kind="var"
    declarations: VariableDeclarator[356,436]
      id: Identifier[356,363] name="counted"
      init: ObjectExpression[366,436]
        properties: Property[369,434] kind="init"
          key: Identifier[369,376] name="valueOf"
          value: FunctionExpression[378,434]
            body: BlockStatement[390,434]
              body[0]: ExpressionStatement[394,419]
                expression: CallExpression[394,418]
                  callee: MemberExpression[394,405]
                    object: Identifier[394,401] name="console"
                    property: Identifier[402,405] name="log"
                  arguments: Literal[406,417] value="converted" raw="\"converted\""
              body[1]: ReturnStatement[422,431]
                argument: Literal[429,430] value=4 raw="4"
  body[3]: ExpressionStatement[438,478]
    expression: CallExpression[438,477]
      callee: MemberExpression[438,449]
        object: Identifier[438,445] name="console"
        property: Identifier[446,449] name="log"
      arguments[0]: BinaryExpression[450,462] operator="+"
        left: Literal[450,451] value=1 raw="1"
        right: UnaryExpression[454,462] prefix operator="+"
          argument: Identifier[455,462] name="counted"
      arguments[1]: BinaryExpression[464,476] operator="+"
        left: Literal[464,465] value=1 raw="1"
        right: UnaryExpression[468,476] prefix operator="-"
          argument: Identifier[469,476] name="counted"
  body[4]: VariableDeclaration[479,545] kind="var"
    declarations: VariableDeclarator[483,544]
      id: Identifier[483,487] name="held"
      init: ObjectExpression[490,544]
        properties: Property[493,542] kind="get"
          key: Identifier[497,498] name="p"
          value: FunctionExpression[498,542]
            body: BlockStatement[501,542]
              body[0]: ExpressionStatement[505,525]
                expression: CallExpression[505,524]
                  callee: MemberExpression[505,516]
                    object: Identifier[505,512] name="console"
                    property: Identifier[513,516] name="log"
                  arguments: Literal[517,523] value="read" raw="\"read\""
              body[1]: ReturnStatement[528,539]
                argument: Literal[535,538] value="3" raw="\"3\""
  body[5]: ExpressionStatement[546,584]
    expression: CallExpression[546,583]
      callee: MemberExpression[546,557]
        object: Identifier[546,553] name="console"
        property: Identifier[554,557] name="log"
      arguments[0]: BinaryExpression[558,569] operator="+"
        left: Literal[558,559] value=1 raw="1"
        right: UnaryExpression[562,569] prefix operator="+"
          argument: MemberExpression[563,569]
            object: Identifier[563,567] name="held"
            property: Identifier[568,569] name="p"
      arguments[1]: BinaryExpression[571,582] operator="+"
        left: Literal[571,572] value=1 raw="1"
        right: UnaryExpression[575,582] prefix operator="-"
          argument: MemberExpression[576,582]
            object: Identifier[576,580] name="held"
            property: Identifier[581,582] name="p"
```

## prints {"mode":"beautify"}: code

```
var values = [0, -0, 1, "2", "x", null, undefined, true, [3], NaN, Infinity];
values.forEach(
  function(a) {
    console.log(1 + +a, 1 + -a, "s" + (1 + +a), 1 + +a + "s", .5 + +a);
    console.log(1 / (0 + +a), 1 / (0 + -a), 2 - (1 + +a), -0 + +a);
  }
);
var counted =
  {
    valueOf: function() {
      console.log("converted");
      return 4;
    }
  };
console.log(1 + +counted, 1 + -counted);
var held =
  {
    get p() {
      console.log("read");
      return "3";
    }
  };
console.log(1 + +held.p, 1 + -held.p);
```

## prints {"mode":"minify"}: code

```
var values=[0,-0,1,"2","x",null,undefined,true,[3],NaN,Infinity];values.forEach(function(a){console.log(1+ +a,1+-a,"s"+(1+ +a),1+ +a+"s",.5+ +a);console.log(1/(0+ +a),1/(0+-a),2-(1+ +a),-0+ +a)});var counted={valueOf:function(){console.log("converted");return 4}};console.log(1+ +counted,1+-counted);var held={get p(){console.log("read");return"3"}};console.log(1+ +held.p,1+-held.p);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
[0,-0,1,"2","x",null,void 0,!0,[3],NaN,1/0].forEach(function(a){console.log(+a+1,1-a,"s"+(+a+1),+a+1+"s",+a+.5),console.log(1/(+a+0),1/(0-a),2-(+a+1),-0+ +a)});var counted={valueOf:function(){return console.log("converted"),4}};console.log(+counted+1,1-counted);var held={get p(){console.log("read");return"3"}};console.log(+held.p+1,1-held.p);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var values=[0,-0,1,"2","x",null,void 0,!0,[3],NaN,1/0];values.forEach(function(a){console.log(+a+1,1-a,"s"+(+a+1),+a+1+"s",+a+.5),console.log(1/(+a+0),1/(0-a),2-(+a+1),-0+ +a)});var counted={valueOf:function(){return console.log("converted"),4}};console.log(+counted+1,1-counted);var held={get p(){console.log("read");return"3"}};console.log(+held.p+1,1-held.p);
```

## prints {"mode":"copy"}: code

```
// A number added to a converted or negated value: the sum commutes, and
// adding a negation subtracts.
var values = [0, -0, 1, "2", "x", null, undefined, true, [3], NaN, Infinity];
values.forEach(function (a) {
	console.log(1 + +a, 1 + -a, "s" + (1 + +a), 1 + +a + "s", 0.5 + +a);
	console.log(1 / (0 + +a), 1 / (0 + -a), 2 - (1 + +a), -0 + +a);
});
var counted = {
	valueOf: function () {
		console.log("converted");
		return 4;
	}
};
console.log(1 + +counted, 1 + -counted);
var held = {
	get p() {
		console.log("read");
		return "3";
	}
};
console.log(1 + +held.p, 1 + -held.p);

```
