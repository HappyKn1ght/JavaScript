/*
Write a loop that makes seven calls to console.log to output the following
triangle:
#
##
###
####
#####
######
#######
 */

for ( let line = '#'; line.length <= 7; line += '#'){
    console.log(line);
    
}

/*
alternative approach
for ( let line = 1; line <= 7; ++line){
    console.log('#'.repeat(line));
    
}
*/