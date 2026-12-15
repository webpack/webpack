## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] {[11,12] name[14,17] :[17,18] function[19,27] ([28,29] name[29,34] )[34,35] {[36,37] name[40,47] .[47,48] name[48,51] ([51,52] name[52,57] )[57,58] ;[58,59] }[61,62] }[63,64] ;[64,65] function[66,74] name[75,78] ([78,79] name[79,84] )[84,85] {[86,87] const[89,94] name[95,99] =[100,101] {[102,103] name[106,113] ([113,114] )[114,115] {[116,117] name[121,126] =[127,128] num[129,130] ;[130,131] return[135,141] num[142,143] ;[143,144] }[147,148] }[150,151] ;[151,152] name[154,158] .[158,159] name[159,162] ([162,163] +/-[163,164] ([164,165] name[165,169] *[170,171] name[172,177] )[177,178] )[178,179] ;[179,180] name[182,186] .[186,187] name[187,190] ([190,191] +/-[191,192] ([192,193] name[193,197] %[198,199] name[200,205] )[205,206] )[206,207] ;[207,208] }[209,210] name[211,214] ([214,215] num[215,216] )[216,217] ;[217,218] function[219,227] name[228,233] ([233,234] name[234,235] ,[235,236] name[237,238] )[238,239] {[240,241] name[243,247] .[247,248] name[248,251] ([251,252] +/-[252,253] ([253,254] name[254,255] *[256,257] num[258,259] )[259,260] )[260,261] ;[261,262] name[264,268] .[268,269] name[269,272] ([272,273] +/-[273,274] ([274,275] num[275,276] *[277,278] name[279,280] )[280,281] )[281,282] ;[282,283] name[285,289] .[289,290] name[290,293] ([293,294] +/-[294,295] ([295,296] ([296,297] name[297,298] |[299,300] num[301,302] )[302,303] *[304,305] name[306,307] )[307,308] )[308,309] ;[309,310] name[312,316] .[316,317] name[317,320] ([320,321] +/-[321,322] ([322,323] name[323,324] /[325,326] name[327,328] )[328,329] )[329,330] ;[330,331] }[332,333] name[334,339] ([339,340] num[340,341] ,[341,342] num[343,344] )[344,345] ;[345,346] name[347,352] ([352,353] {[353,354] name[355,362] :[362,363] function[364,372] ([373,374] )[374,375] {[376,377] return[378,384] num[385,386] ;[386,387] }[388,389] }[390,391] ,[391,392] num[393,394] )[394,395] ;[395,396] end=397
```

## parses: tree

```
Program[0,397] sourceType="module"
  body[0]: VariableDeclaration[0,65] kind="var"
    declarations: VariableDeclarator[4,64]
      id: Identifier[4,8] name="sink"
      init: ObjectExpression[11,64]
        properties: Property[14,62] kind="init"
          key: Identifier[14,17] name="log"
          value: FunctionExpression[19,62]
            params: Identifier[29,34] name="value"
            body: BlockStatement[36,62]
              body: ExpressionStatement[40,59]
                expression: CallExpression[40,58]
                  callee: MemberExpression[40,51]
                    object: Identifier[40,47] name="console"
                    property: Identifier[48,51] name="log"
                  arguments: Identifier[52,57] name="value"
  body[1]: FunctionDeclaration[66,210]
    id: Identifier[75,78] name="run"
    params: Identifier[79,84] name="right"
    body: BlockStatement[86,210]
      body[0]: VariableDeclaration[89,152] kind="const"
        declarations: VariableDeclarator[95,151]
          id: Identifier[95,99] name="left"
          init: ObjectExpression[102,151]
            properties: Property[106,148] method kind="init"
              key: Identifier[106,113] name="valueOf"
              value: FunctionExpression[113,148]
                body: BlockStatement[116,148]
                  body[0]: ExpressionStatement[121,131]
                    expression: AssignmentExpression[121,130] operator="="
                      left: Identifier[121,126] name="right"
                      right: Literal[129,130] value=5 raw="5"
                  body[1]: ReturnStatement[135,144]
                    argument: Literal[142,143] value=2 raw="2"
      body[1]: ExpressionStatement[154,180]
        expression: CallExpression[154,179]
          callee: MemberExpression[154,162]
            object: Identifier[154,158] name="sink"
            property: Identifier[159,162] name="log"
          arguments: UnaryExpression[163,178] prefix operator="-"
            argument: BinaryExpression[165,177] operator="*"
              left: Identifier[165,169] name="left"
              right: Identifier[172,177] name="right"
      body[2]: ExpressionStatement[182,208]
        expression: CallExpression[182,207]
          callee: MemberExpression[182,190]
            object: Identifier[182,186] name="sink"
            property: Identifier[187,190] name="log"
          arguments: UnaryExpression[191,206] prefix operator="-"
            argument: BinaryExpression[193,205] operator="%"
              left: Identifier[193,197] name="left"
              right: Identifier[200,205] name="right"
  body[2]: ExpressionStatement[211,218]
    expression: CallExpression[211,217]
      callee: Identifier[211,214] name="run"
      arguments: Literal[215,216] value=3 raw="3"
  body[3]: FunctionDeclaration[219,333]
    id: Identifier[228,233] name="plain"
    params[0]: Identifier[234,235] name="a"
    params[1]: Identifier[237,238] name="b"
    body: BlockStatement[240,333]
      body[0]: ExpressionStatement[243,262]
        expression: CallExpression[243,261]
          callee: MemberExpression[243,251]
            object: Identifier[243,247] name="sink"
            property: Identifier[248,251] name="log"
          arguments: UnaryExpression[252,260] prefix operator="-"
            argument: BinaryExpression[254,259] operator="*"
              left: Identifier[254,255] name="a"
              right: Literal[258,259] value=4 raw="4"
      body[1]: ExpressionStatement[264,283]
        expression: CallExpression[264,282]
          callee: MemberExpression[264,272]
            object: Identifier[264,268] name="sink"
            property: Identifier[269,272] name="log"
          arguments: UnaryExpression[273,281] prefix operator="-"
            argument: BinaryExpression[275,280] operator="*"
              left: Literal[275,276] value=2 raw="2"
              right: Identifier[279,280] name="b"
      body[2]: ExpressionStatement[285,310]
        expression: CallExpression[285,309]
          callee: MemberExpression[285,293]
            object: Identifier[285,289] name="sink"
            property: Identifier[290,293] name="log"
          arguments: UnaryExpression[294,308] prefix operator="-"
            argument: BinaryExpression[296,307] operator="*"
              left: BinaryExpression[297,302] operator="|"
                left: Identifier[297,298] name="a"
                right: Literal[301,302] value=0 raw="0"
              right: Identifier[306,307] name="b"
      body[3]: ExpressionStatement[312,331]
        expression: CallExpression[312,330]
          callee: MemberExpression[312,320]
            object: Identifier[312,316] name="sink"
            property: Identifier[317,320] name="log"
          arguments: UnaryExpression[321,329] prefix operator="-"
            argument: BinaryExpression[323,328] operator="/"
              left: Identifier[323,324] name="a"
              right: Identifier[327,328] name="b"
  body[4]: ExpressionStatement[334,346]
    expression: CallExpression[334,345]
      callee: Identifier[334,339] name="plain"
      arguments[0]: Literal[340,341] value=6 raw="6"
      arguments[1]: Literal[343,344] value=4 raw="4"
  body[5]: ExpressionStatement[347,396]
    expression: CallExpression[347,395]
      callee: Identifier[347,352] name="plain"
      arguments[0]: ObjectExpression[353,391]
        properties: Property[355,389] kind="init"
          key: Identifier[355,362] name="valueOf"
          value: FunctionExpression[364,389]
            body: BlockStatement[376,389]
              body: ReturnStatement[378,387]
                argument: Literal[385,386] value=3 raw="3"
      arguments[1]: Literal[393,394] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var sink =
  {
    log: function(value) {
      console.log(value);
    }
  };
function run(right) {
  const left =
    {
      valueOf() {
        right = 5;
        return 2;
      }
    };
  sink.log(-(left * right));
  sink.log(-(left % right));
}
run(3);
function plain(a, b) {
  sink.log(-(a * 4));
  sink.log(-(2 * b));
  sink.log(-((a | 0) * b));
  sink.log(-(a / b));
}
plain(6, 4);
plain(
  {
    valueOf: function() {
      return 3;
    }
  },
  2
);
```

## prints {"mode":"minify"}: code

```
var sink={log:function(value){console.log(value)}};function run(right){const left={valueOf(){right=5;return 2}};sink.log(-(left*right));sink.log(-(left%right))}run(3);function plain(a,b){sink.log(-(a*4));sink.log(-(2*b));sink.log(-((a|0)*b));sink.log(-(a/b))}plain(6,4);plain({valueOf:function(){return 3}},2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var sink={log:function(value){console.log(value)}};(function(right){let left={valueOf:()=>(right=5,2)};sink.log(-(left*right)),sink.log(-(left%right))})(3);function plain(a,b){sink.log(-a*4),sink.log(-2*b),sink.log(-(a|0)*b),sink.log(-a/b)}plain(6,4),plain({valueOf:function(){return 3}},2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var sink={log:function(value){console.log(value)}};function run(right){let left={valueOf:()=>(right=5,2)};sink.log(-(left*right)),sink.log(-(left%right))}run(3);function plain(a,b){sink.log(-a*4),sink.log(-2*b),sink.log(-(a|0)*b),sink.log(-a/b)}plain(6,4),plain({valueOf:function(){return 3}},2);
```

## prints {"mode":"copy"}: code

```
var sink = {
	log: function (value) {
		console.log(value);
	}
};
function run(right) {
	const left = {
		valueOf() {
			right = 5;
			return 2;
		}
	};
	sink.log(-(left * right));
	sink.log(-(left % right));
}
run(3);
function plain(a, b) {
	sink.log(-(a * 4));
	sink.log(-(2 * b));
	sink.log(-((a | 0) * b));
	sink.log(-(a / b));
}
plain(6, 4);
plain({ valueOf: function () { return 3; } }, 2);

```
